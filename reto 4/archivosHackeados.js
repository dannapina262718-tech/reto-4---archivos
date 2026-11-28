function decodeFilename(archivo){
    //recorre el arreglo hasat encontarar el primer guin bajo
    for(var i = 0; archivo[i]!=="_"; i++){}
    largoArchivo = archivo.length;
    //recorre el arreglo (iniciando por el fin) hasta encontrar el ultimo .
    for(var j = largoArchivo-1; archivo[j]!=="."; j--){}
    //-1 para que no se guarde el guion bajo
    const inicioNomReal = i+1;
    //se saca la difenrencia y se pone en negativo
    const finNomReal = -(largoArchivo-j);
    return archivo.slice(inicioNomReal, finNomReal);
   
}

console.log(decodeFilename('2023122512345678_gameAssets.png.tmp'));
// ➞ "gameAssets.png"

console.log(decodeFilename('42_user-data.json.backup'));
// ➞ "user-data.json"

console.log(decodeFilename('987654321_level-1-config.csv.old'));
// ➞ "level-1-config.csv"