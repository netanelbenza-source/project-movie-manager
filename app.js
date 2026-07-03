import input from "analiza-sync";
import readlineSync from "readline-sync";
import {
  Show_all_movies,
  Show_by_id,
  CrateIdandBook,
  Delete_movie,
  Update_rate,
  SearchbyName,
  Sortbygenre,
  ShowStatistics,
} from "./services/movie.service.js";
import { readFileJson } from "./services/file.service.js";

const listMenu = [
  "Show all movies",
  "Show by id",
  "Create new movie",
  "Delete movie",
  "Update rate",
  "Search by name",
  "Sort by genre",
  "Show statistics",
];

async function main() {
  const creatbook = CrateIdandBook();
  let EXIT = true;
  while (EXIT === true) {
    const yourChoice = readlineSync.keyInSelect(listMenu, "your-choice?") + 1;
    switch (yourChoice) {
      case 1:
        console.log(await Show_all_movies());
        break;
      case 2:
        const input_choice = input(" please enrer id ");
        console.table(await Show_by_id(input_choice));
        break;
      case 3:
        let ToRun = true;
        while (ToRun) {
          const input_name_movie = input(
            " please enrer name_of_movie ",
          ).toLowerCase();
          const input_genre = input(" please enrer genre ");
          const input_Release_year = input(" please enrer Release year ");
          const input_Rating = input(" please enrer Rating ");
          let creatbooks = await creatbook(
            input_name_movie,
            input_genre,
            input_Release_year,
            input_Rating,
          );
          if (creatbooks === "0") {
            ToRun = false;
          }
        }
        break;
      case 4:
        const input_id = input(" please enter id of book ");
        await Delete_movie(input_id);
        break;
      case 5:
        const id = input(" please enter id of book ");
        const input_new_ret = input(" please enter new reting for book ");
        await Update_rate(id, input_new_ret);
        break;

      case 6:
        const input_string = input(
          " please enter string to search ",
        ).toLowerCase();
        await SearchbyName(input_string);
        break;

      case 7:
        const input_genre = input(
          " please enter genre to search ",
        ).toLowerCase();
        await Sortbygenre(input_genre);
        break;
      case 8:
        await ShowStatistics();
        break;
      case 0:
        EXIT = false;
        break;
    }
  }
}

main();
