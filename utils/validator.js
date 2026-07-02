


function  chekType(str){
    if(!isNaN(str))return true
    return false
}



function chekName(name){
    if (name.length === 0)
        return false
    return true}

function chekRelease_year(Release_year){
    if (+ Release_year < 1900)
        return false
    return true}    



console.log(chekType("f"))    