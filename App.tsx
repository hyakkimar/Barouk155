import React, { useState } from 'react';
import { ReviewData } from './types';
import { generateReviewResponse } from './services/geminiService';
import { ReviewForm } from './components/ReviewForm';
import { ResponseDisplay } from './components/ResponseDisplay';
import { UtensilsCrossed } from 'lucide-react';

const App: React.FC = () => {
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReviewSubmit = async (data: ReviewData) => {
    setIsLoading(true);
    setError(null);
    try {
      const generatedText = await generateReviewResponse(data);
      setResponse(generatedText);
    } catch (err) {
      setError("Une erreur est survenue lors de la communication avec Barouk Bot. Veuillez vérifier votre clé API ou réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResponse(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 selection:bg-amber-200 selection:text-amber-900">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
           }}>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <header className="mb-10 text-center space-y-4">
          <div className="inline-flex items-center justify-center p-4 bg-stone-900 rounded-full shadow-2xl mb-2 ring-4 ring-amber-500/20">
            <UtensilsCrossed className="w-10 h-10 text-amber-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-stone-900">
            Barouk <span className="text-amber-600">Bot</span>
          </h1>
          <p className="text-stone-500 text-lg max-w-lg mx-auto leading-relaxed">
            L'assistant intelligent pour la gestion de la réputation du <span className="font-semibold text-stone-800">Barouk 155</span>.
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg animate-fade-in" role="alert">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {!response ? (
             <div className="animate-fade-in-up">
                <ReviewForm onSubmit={handleReviewSubmit} isLoading={isLoading} />
             </div>
          ) : (
             <ResponseDisplay response={response} onReset={handleReset} />
          )}
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-stone-400 text-sm">
          <p>© {new Date().getFullYear()} Barouk 155 • Marrakech</p>
          <p className="mt-1 opacity-60">Propulsé par Google Gemini 2.5</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
