import connectDB from "@/lib/mongodb";
import Pokemon from "./pokemon.model";

export class PokemonService {
    static async findPokemonBySlug(request) {
        try {
            await connectDB();
            return await Pokemon.findOne({ Slug: request.params.slug });
        } catch (error) {
            throw new Error("No pokemon found with the given Name");
        }
    }

    static async findAllPokemon() {
        try {
            await connectDB();
            return await Pokemon.find();
        } catch (error) {
            throw new Error("No pokemon found");
        }
    }

}

