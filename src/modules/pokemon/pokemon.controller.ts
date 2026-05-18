import { PokemonService } from "./pokemon.service";

export class PokemonController {

    

    static async GetPokemon({ slugParam }: { slugParam: string }) {
        try {
            const pokemon = await PokemonService.findPokemonBySlug(slugParam);
            if (!pokemon) {
                return Response.json({error : "No pokemon found" }, { status: 404 });
            }

            return Response.json(pokemon, { status: 200 });
        } catch (error) {
            return Response.json({ error: "An error occurred while fetching the pokemon data" }, { status: 500 });
        }
    }

    static async getAllPokemon() {
        try {
            const pokemonList = await PokemonService.findAllPokemon();
            return Response.json(pokemonList, { status: 200 });
        } catch (error) {
            return Response.json({ error: "An error occurred while fetching the pokemon list" }, { status: 500 });
        }
    }

}