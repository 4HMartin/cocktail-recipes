import {useAppStore} from "../stores/useAppStore.ts";
import type {SyntheticEvent} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function GenerateAI() {

    const showNotification = useAppStore(state => state.showNotification);
    const generateRecipe = useAppStore(state => state.generateRecipe);
    const recipe = useAppStore(state => state.recipe);
    const isGenerating = useAppStore(state => state.isGenerating);

    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = new FormData(e.currentTarget);
        const prompt = form.get('prompt') as string;

        if(prompt.trim() === ''){
            showNotification({
                text: 'You must provide the search content',
                error: true
            })
            return
        }

        await generateRecipe(prompt);
    }

    return (
        <>
            <h1 className="text-6xl font-extrabold uppercase">Generate a recipe using AI</h1>

            <div className="max-w-4xl mx-auto">
                <form
                    onSubmit={handleSubmit}
                    className='flex flex-col space-y-3 py-10'
                >
                    <div className="relative">
                        <input
                            name="prompt"
                            id="prompt"
                            className="border bg-white p-4 rounded-lg w-full border-slate-800"
                            placeholder="Generate a recipe with ingredients. Ex. A drink made with vodka and mango."
                        />
                        <button
                            type="submit"
                            aria-label="Enviar"
                            className={`cursor-pointer absolute top-1/2 right-5 transform -translate-x-1/2 -translate-y-1/2 ${isGenerating ? 'cursor-progress opacity-50' : ''}`}
                            disabled={isGenerating}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                                 stroke="currentColor" className="w-10 h-10">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                      d="m15 11.25-3-3m0 0-3 3m3-3v7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </button>
                    </div>
                </form>

                <div className="pb-10 pt-2 whitespace-pre-wrap">
                    {isGenerating &&
                        <p className="text-center font-bold tracking-wide animate-blink mb-6">Generating...</p>
                    }
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {recipe}
                    </ReactMarkdown>
                </div>
            </div>
        </>
    )
}