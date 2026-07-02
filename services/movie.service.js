import { readFileJson } from "./file.service.js";
import {chekName} from "../utils/validator.js"

export async function Show_all_movies() {
  const data = await readFileJson()
  const list_title = data.map(obj => obj.title)
  return list_title
}




export async function Show_by_id(id) {
  const data = await readFileJson()
  const filterById = data.filter(obj => obj.id == id)
  if (filterById.length === 0){return " The id not found "}
  return filterById
}



function CreateNewMovie(name,genre,Release_year,reting){
         chekName(name)
         

    
   


    id ++
    
}


export function CrateIdandBook(){
  let id = 0
  return CreateNewMovie
}

