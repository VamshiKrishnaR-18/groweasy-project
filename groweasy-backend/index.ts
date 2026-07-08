import express, { type Request, type Response } from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import Papa from 'papaparse';
import { processBatchWithAI } from './services/aiService.js'; 

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:3000', methods: ['POST', 'GET'] }));
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

const chunkArray = (arr: any[], size: number) => {
    return Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
        arr.slice(i * size, i * size + size)
    );
};

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// NEW: The Retry Wrapper Function
const withRetry = async (fn: () => Promise<any>, retries = 3, delay = 15000) => {
    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (error: any) {
            if (i === retries - 1) throw error; // If it's the last attempt, officially fail
            console.warn(`⚠️ API Error. Retrying in ${delay / 1000}s... (Attempt ${i + 1} of ${retries})`);
            await sleep(delay);
        }
    }
};

app.post('/api/process-csv', upload.single('file'), async (req: Request, res: Response): Promise<void> => {
    try {
        if (!req.file) {
            res.status(400).json({ error: 'No file uploaded.' });
            return;
        }

        const csvContent = req.file.buffer.toString('utf-8');

        const parsedData = Papa.parse(csvContent, {
            header: true,
            skipEmptyLines: true,
        });

        const rawRecords = parsedData.data;
        const totalRows = rawRecords.length;
        
        const batches = chunkArray(rawRecords, 50);
        let successfullyParsed: any[] = [];
        
        console.log(`\n📦 Processing ${totalRows} rows in ${batches.length} batches...`);

        for (let i = 0; i < batches.length; i++) {
            console.log(`⏳ Sending batch ${i + 1} of ${batches.length} to AI...`);
            
            try {
                // THE FIX: Wrap the AI call in our new retry logic
                const aiProcessedBatch = await withRetry(() => processBatchWithAI(batches[i]!));
                
                const safeBatch = aiProcessedBatch || []; 
                successfullyParsed = [...successfullyParsed, ...safeBatch];
                
                if (i < batches.length - 1) {
                    console.log(`⏸️ Pausing for 12 seconds to respect API rate limits...`);
                    await sleep(12000); 
                }
            } catch (batchError) {
                console.error(`❌ Batch ${i + 1} failed permanently after retries. Skipping.`, batchError);
            }
        }

        const skippedCount = totalRows - successfullyParsed.length;
        console.log(`✅ Done! Imported: ${successfullyParsed.length}, Skipped: ${skippedCount}`);

        res.json({
            success: true,
            data: successfullyParsed,
            stats: {
                totalImported: successfullyParsed.length,
                totalSkipped: skippedCount
            }
        });

    } catch (error) {
        console.error('Error processing file:', error);
        res.status(500).json({ error: 'Internal server error during AI processing.' });
    }
});

app.listen(port, () => {
    console.log(`🚀 GrowEasy Backend running on http://localhost:${port}`);
});