import { readFileJson } from "../services/file.service.js";


export function chekType(num) {
  if (isNaN(num)) throw new Error("The input most to be intger");
}

export function chekName(name) {
  if (name.length === 0) throw Error("The name clean");
}

export function chekRelease_year(Release_year) {
  chekType(Release_year);
  if (+Release_year < 1900 || +Release_year > 2026) {
    throw Error("Invalid release year");
  }
}

export function chekreting(num) {
  chekType(num);
  if (+num < 0 || +num > 10)
    throw new Error("The rating must be between 0 and 10.");
}



export async function countOfmovie(){
    const get_data  = await readFileJson()
    return get_data.length
}


export async function averageOFgenre(){
    const get_data  = await readFileJson()
    const sum_genre = get_data.map(obj => + obj.reting).reduce((acc,cur) => acc + cur , 0)
    return sum_genre / get_data.length
}

export async function get_The_highest_rating (){
    const get_data  = await readFileJson()
    const sum_genre = get_data.sort((a,b)=> b.reting - a.reting)
    return sum_genre[0]
}



