import { PokemonController } from '@/src/modules/pokemon/pokemon.controller';

interface RouteContext {
  params: Promise<{ slug: string }> | { slug: string }; 
}

export async function GET(request: Request, context: RouteContext) {
    const params = await context.params; 
    const slugParam = params.slug;

    return await PokemonController.GetPokemon({ slugParam });
}