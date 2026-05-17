import { PokemonController } from "@/modules/pokemon/pokemon.controller";

export async function GET() {
    return await PokemonController.getAllPokemon();
}