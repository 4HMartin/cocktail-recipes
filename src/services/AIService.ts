import { streamText } from "ai";
import { openRouter } from "../lib/ai";

// List of available free models: https://openrouter.ai/models?variant=free&output_modalities=text&order=latency-low-to-high
// AI SDK VERCEL - System Prompts: https://ai-sdk.dev/docs/foundations/prompts#system-prompts
// AI SDK VERCEL - Temperature settings: https://ai-sdk.dev/docs/ai-sdk-core/prompt-engineering#temperature-settings

export default {
    async generateRecipe(prompt: string){
        const result = streamText({
            model: openRouter('nvidia/nemotron-3.5-lightning:free'),
            prompt,
            instructions: 'You are a professional bartender with over 50 years experience. Your aim is to provide a recipe for a drink based on the details of the request. If the enquiry is not related to instructions for a drink or a recipe, politely decline the request, stating the reason.',
            temperature: 0
        })

        return result.textStream
    }
}