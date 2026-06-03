

let primernum = Number(prompt("Ingrese el primer numero:"));
let segundonum = Number(prompt("ingrese el segundo numero"));
let tercernum = Number(prompt("Ingrese el tercer numero"));

if (primernum === segundonum && segundonum === tercernum) {
    console.log("¡Los números son iguales!");
    document.getElementById("resultado").innerHTML = "Los números son iguales.";
}else {
   
    let mayor, centro, menor;

  
    if (primernum >= segundonum && primernum >= tercernum) {
        mayor = primernum;
        
      
        if (segundonum >= tercernum) {
            centro = segundonum;
            menor = tercernum;
        } else {
            centro = tercernum;
            menor = segundonum;
        }
    } 
    
    else if (segundonum >= primernum && segundonum >= tercernum) {
        mayor = segundonum;

        if (primernum >= tercernum) {
            centro = primernum;
            menor = tercernum;
        } else {
            centro = tercernum;
            menor = primernum;
        }
        
        
    } 

    else {
        mayor = tercernum;
         if (primernum >= segundonum) {
          centro = primernum;
           menor = segundonum;
        } else {
           centro = segundonum;
            menor = primernum;
}
        
        
    }

    document.getElementById("resultado").innerHTML = 
        "De mayor a menor: " + mayor + ", " + centro + ", " + menor + "<br>" +
        "De menor a mayor: " + menor + ", " + centro + ", " + mayor;
}
