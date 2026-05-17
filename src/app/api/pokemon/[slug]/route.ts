import { PokemonController } from '@/src/modules/pokemon/pokemon.controller';

export async function GET(request: Request) {
    return await PokemonController.getPokemonBySlug(request);
}