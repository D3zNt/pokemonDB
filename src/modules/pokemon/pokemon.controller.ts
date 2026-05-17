import { PokemonService } from "./pokemon.service";

export class PokemonController {
    private pokemonService: PokemonService;

    constructor(pokemonService: PokemonService) {
        this.pokemonService = pokemonService;
    }


    static async getPokemonBySlug(request: Request) {
        try {
            const pokemon = await PokemonService.findPokemonBySlug(request);

            return new Response
            
        } catch (error) {
    }