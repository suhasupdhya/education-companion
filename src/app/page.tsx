"use client";
import React, { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      setOutput(data.result);
    } catch (err) {
      setOutput("Error generating content. Please try again.");
    }
    setLoading(false);
  };

  // Differentiated Materials State
  const [image, setImage] = useState<File | null>(null);
  const [grades, setGrades] = useState<number[]>([]);
  const [diffLoading, setDiffLoading] = useState(false);
  const [worksheets, setWorksheets] = useState<{grade: number, content: string}[]>([]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleGradeChange = (grade: number) => {
    setGrades((prev) =>
      prev.includes(grade) ? prev.filter((g) => g !== grade) : [...prev, grade]
    );
  };

  const handleGenerateWorksheets = async (e: React.FormEvent) => {
    e.preventDefault();
    setDiffLoading(true);
    setWorksheets([]);
    // Mock AI response
    setTimeout(() => {
      setWorksheets(
        grades.map((grade) => ({
          grade,
          content: `Mock worksheet for Grade ${grade} based on uploaded image. (AI integration coming soon)`
        }))
      );
      setDiffLoading(false);
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2 text-blue-700">Generate Hyper-Local Content</h1>
        <p className="mb-6 text-gray-700">
          Enter a teaching request in English (e.g., "Create a story about farmers to explain different soil types").
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <textarea
            className="border border-gray-300 rounded-lg p-3 min-h-[80px] focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Type your request here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
            disabled={loading || !input.trim()}
          >
            {loading ? "Generating..." : "Generate Content"}
          </button>
        </form>
        <div className="mt-6 min-h-[100px]">
          {output && (
            <div className="bg-gray-100 p-4 rounded-lg text-gray-800 whitespace-pre-line">
              {output}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-xl w-full bg-white rounded-xl shadow-lg p-8 mt-10">
        <h2 className="text-2xl font-bold mb-2 text-green-700">Create Differentiated Materials</h2>
        <p className="mb-4 text-gray-700">
          Upload a photo of a textbook page and select grade levels to generate tailored worksheets.
        </p>
        <form onSubmit={handleGenerateWorksheets} className="flex flex-col gap-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
            required
          />
          <div className="flex gap-4 flex-wrap">
            {[1,2,3,4,5].map((grade) => (
              <label key={grade} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={grades.includes(grade)}
                  onChange={() => handleGradeChange(grade)}
                  className="accent-green-600"
                />
                Grade {grade}
              </label>
            ))}
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition"
            disabled={diffLoading || !image || grades.length === 0}
          >
            {diffLoading ? "Generating..." : "Generate Worksheets"}
          </button>
        </form>
        <div className="mt-6 space-y-4">
          {worksheets.map((ws) => (
            <div key={ws.grade} className="bg-green-50 p-4 rounded-lg text-green-900">
              <div className="font-bold mb-1">Grade {ws.grade} Worksheet</div>
              <div>{ws.content}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
