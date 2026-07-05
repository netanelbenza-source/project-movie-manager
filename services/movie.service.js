import { writeFileJson, readFileJson } from "./file.service.js";
import {
  chekName,
  chekRelease_year,
  chekreting,
  chekType,
  countOfmovie,
  averageOFgenre,
  get_The_highest_rating,
} from "../utils/validator.js";

export async function Show_all_movies() {
  const data = await readFileJson();
  const list_title = data.map((obj) => obj.name);
  return list_title;
}

export async function Show_by_id(id) {
  const data = await readFileJson();
  const filterById = data.filter((obj) => obj.id == id);
  if (filterById.length === 0) {
    return " The id not found ";
  }
  return filterById;
}

export function CrateIdandBook() {
  let id = 0;
  async function CreateNewMovie(name, genre, Release_year, reting) {
    try {
      chekName(name);
      chekRelease_year(Release_year);
      chekreting(reting);
      chekType(genre);
    } catch (err) {
      console.log(err.message);
      return "1";
    }
    try {
      id++;
      const data = await readFileJson();
      const obj = {
        id,
        name: name,
        genre: genre,
        Release_year: Release_year,
        reting: reting,
      };
      data.push(obj);
      await writeFileJson(data);
      return "0";
    } catch (err) {
      console.log(err.message);
    }
  }
  return CreateNewMovie;
}

export async function Delete_movie(id) {
  try {
    chekType(id);
    const data = await readFileJson();
    const deleteObj = data.filter((obj) => obj.id != +id);
    const writeFile = await writeFileJson(deleteObj);
  } catch (err) {
    console.log(err.message);
  }
}

export async function Update_rate(id, ret) {
  try {
    chekType(id);
    chekType(ret);
    const data = await readFileJson();
    const update_rate = data.map((obj) => {
      if (obj.id == id) {
        obj.reting = ret;
        return obj;
      }
      return obj;
    });
    const writeFile = await writeFileJson(update_rate);
  } catch (err) {
    console.log(err.message);
  }
}

export async function SearchbyName(string) {
  try {
    const data = await readFileJson();
    const sercdata = data.map((obj) => obj.name);
    const serchObj = sercdata.filter((name) => name.includes(string));
    console.log(serchObj);
  } catch (err) {
    console.log(err.message);
  }
}

export async function Sortbygenre(genre) {
  try {
    const data = await readFileJson();
    const Sortbygenre = data.filter((obj) => obj.genre === genre);
    console.table(Sortbygenre);
  } catch (err) {
    console.log(err.message);
  }
}

export async function ShowStatistics() {
  try {
    const data = await readFileJson()
    const result_count =  countOfmovie(data);
    const result_average =  averageOFgenre(data);
    const result_highest_rating =  get_The_highest_rating(data);
    const listOFstastica = [
      {
        count_movie: result_count,
        average_genre: result_average,
        highest_rating: result_highest_rating.name,
      },
    ];
    console.table(listOFstastica);
  } catch (err) {
    console.log(err.message);
  }
}
