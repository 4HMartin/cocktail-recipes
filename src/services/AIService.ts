import { streamText } from "ai";
import { openRouter } from "../lib/ai";

// List of available free models: https://openrouter.ai/models?variant=free&output_modalities=text&order=latency-low-to-high

export default {
    async generateRecipe(prompt: string){
        const result = streamText({
            model: openRouter('minimax/minimax-m2.7:free'),
            prompt
        })

        return result.textStream
    }
}