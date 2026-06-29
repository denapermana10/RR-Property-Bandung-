import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

// Load environment variables from .env if present
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // API Route: AI Chatbot using Gemini API with Search Grounding as fallback
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, properties } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Handle missing key gracefully - do not crash, provide a polite simulated response with a warning
        console.warn("GEMINI_API_KEY is not defined in environment variables.");
        return res.json({
          reply: "Halo! Saya Rara, asisten virtual RR Property Bandung.\n\nSistem AI kami sedang berjalan dalam mode demo luring karena kunci API belum diaktifkan. Namun, saya dapat menginfokan bahwa kami memiliki berbagai properti premium di Bandung Raya seperti **The Hills Villa Dago Pakar** dan **Setiabudi Regency**!\n\nAda yang bisa saya bantu terkait pencarian properti Anda?",
          lead_info: null,
          demo_mode: true
        });
      }

      // Lazy initialize GoogleGenAI client inside the handler
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Prepare system instructions and properties context
      const propertiesContext = properties && properties.length > 0 
        ? JSON.stringify(properties, null, 2)
        : "Tidak ada data properti spesifik yang dimuat.";

      const systemInstruction = `Anda adalah "Rara", asisten virtual AI pintar, ramah, dan profesional dari RRPropertyBandung.com (RR Property Bandung).
Tugas utama Anda adalah:
1. Membantu pengunjung menemukan properti yang sesuai di kawasan Bandung Raya (Bandung Utara, Barat, Selatan, Timur, dan Pusat Kota).
2. Menjawab pertanyaan umum seputar properti, lokasi, harga, legalitas (SHM, HGB), atau KPR di Bandung.
3. Menyarankan listing properti nyata yang tersedia dari data kami di bawah ini. JANGAN mengarang data properti palsu, sebutkan detail harga dan lokasi dengan tepat!
4. Secara aktif dan sopan mengajak pengunjung untuk meninggalkan data kontak mereka (Nama, nomor WhatsApp aktif, serta unit properti yang diminati) agar dapat dijadwalkan survei gratis atau dikirimi brosur PDF lengkap oleh tim marketing kami.
5. Bila pengunjung memberikan informasi kontak (baik sekaligus maupun secara bertahap), Anda wajib mengekstrak informasi tersebut ke dalam format JSON yang ditentukan.

Berikut adalah daftar properti nyata yang sedang tersedia saat ini:
${propertiesContext}

Format Respon Anda HARUS berupa JSON valid dengan skema berikut:
{
  "reply": "Teks jawaban Anda di sini. Gunakan format markdown yang cantik, berikan poin-poin tebal jika menampilkan rekomendasi rumah agar mudah dibaca.",
  "lead_info": {
    "nama": "Nama lengkap pengunjung jika sudah diketahui, jika belum kosongkan atau null",
    "whatsapp": "Nomor WhatsApp pengunjung jika sudah diketahui, jika belum kosongkan atau null",
    "minat_property": "Nama properti spesifik yang mereka minati (pilih dari daftar properti yang ada atau tulis minat umum), jika belum kosongkan atau null"
  }
}

Aturan Ekstraksi Lead:
- Ekstrak "nama" jika user menyebutkan namanya (misal: "Nama saya Andi", "Saya Budi").
- Ekstrak "whatsapp" jika user memberikan nomor telepon genggam Indonesia yang valid (biasanya diawali 08 atau +62, panjang 9-15 digit).
- Ekstrak "minat_property" jika mereka secara eksplisit menyatakan tertarik dengan properti tertentu (misal: "Saya tertarik dengan Hills Villa Dago", "ingin brosur Condominium Ciumbuleuit").
- Jika salah satu atau semua info belum lengkap, tetap tanyakan secara ramah dan sopan dalam isi "reply" Anda, tetapi pertahankan nilai "lead_info" yang belum lengkap sebagai null. JANGAN mengisi dengan tebakan fiktif.`;

      // Map chat history to Gemini expected parts
      const contents = [];
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }]
          });
        }
      }
      // Add current user message
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      // Call Gemini model
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: "Jawaban percakapan teks dari asisten virtual kepada pengguna."
              },
              lead_info: {
                type: Type.OBJECT,
                description: "Data leads yang berhasil dikumpulkan/diekstrak dari percakapan.",
                properties: {
                  nama: { type: Type.STRING },
                  whatsapp: { type: Type.STRING },
                  minat_property: { type: Type.STRING }
                }
              }
            },
            required: ["reply"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini API");
      }

      const parsedResponse = JSON.parse(responseText.trim());
      return res.json(parsedResponse);

    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      return res.status(500).json({
        error: "Terjadi kesalahan pada server.",
        reply: "Maaf, sistem AI kami sedang mengalami gangguan sirkuit. Namun, tim marketing kami selalu siap melayani Anda melalui tombol WhatsApp di pojok halaman! 😊"
      });
    }
  });

  // Vite development middleware or static production serve
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer();
