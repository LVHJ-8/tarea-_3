// para borar el contenido que ya dentro los recuadros
function limpiar(inputId, resultadoId){
    document.getElementById(inputId).value = "";
    document.getElementById(resultadoId).innerHTML = "";
}

function mostrar(id, txt){
    document.getElementById(id).innerHTML = txt;
}

// 1
function ejercicio1(){
    let nombre = document.getElementById("nombre").value;
    mostrar("res1", nombre);
}

// 2
function ejercicio2(){
    let a = +document.getElementById("a").value;
    let b = +document.getElementById("b").value;
    mostrar("res2", a + b);
}

// 3
function ejercicio3(){
    let edad = +document.getElementById("edad").value;
    mostrar("res3", `Tengo ${edad} años`);
}

// 4
function ejercicio4(){
    let n = +document.getElementById("num4").value;
    mostrar("res4", n.toString());
}

// 5
function ejercicio5(){
    const PI = 3.1416;
    mostrar("res5", PI);
}

// 6
function ejercicio6(){
    let base = +document.getElementById("base").value;
    let altura = +document.getElementById("altura").value;
    mostrar("res6", base * altura);
}

// 7
function ejercicio7(){
    let a = +document.getElementById("n1").value;
    let b = +document.getElementById("n2").value;
    mostrar("res7", a % b);
}

// 8
function ejercicio8(){
    let n = +document.getElementById("inc").value;
    n++;
    mostrar("res8", n);
}

// 9
function ejercicio9(){
    let x = +document.getElementById("x").value;
    let y = +document.getElementById("y").value;
    mostrar("res9", `> ${x>y} | < ${x<y} | == ${x===y}`);
}

// 10
function ejercicio10(){
    let n = +document.getElementById("num10").value;
    mostrar("res10", n>10);
}

// 11
function ejercicio11(){
    let n = +document.getElementById("num11").value;
    mostrar("res11", n%2==0 ? "PAR":"IMPAR");
}

// 12
function ejercicio12(){
    let e = +document.getElementById("edad12").value;
    mostrar("res12", e>=18?"Mayor":"Menor");
}

// 13
function ejercicio13(){
    let a = +document.getElementById("a13").value;
    let b = +document.getElementById("b13").value;
    mostrar("res13", a>b?a:(b>a?b:"Iguales"));
}

// 14
function ejercicio14(){
    let n = +document.getElementById("nota").value;
    mostrar("res14", n>=11?"Aprobado":"Desaprobado");
}

// 15
function ejercicio15(){
    let d = +document.getElementById("dia").value;
    let dias=["","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
    mostrar("res15", dias[d]||"Inválido");
}

// 16
function ejercicio16(){
    let r="";
    for(let i=1;i<=10;i++) r+=i+" ";
    mostrar("res16", r);
}

// 17
function ejercicio17(){
    let s=0;
    for(let i=1;i<=100;i++) s+=i;
    mostrar("res17", s);
}

// 18
function ejercicio18(){
    let n = +document.getElementById("tabla").value;
    let r="";
    for(let i=1;i<=10;i++) r+=`${n}x${i}=${n*i}<br>`;
    mostrar("res18", r);
}

// 19
function ejercicio19(){
    let r="";
    for(let i=10;i>=1;i--) r+=i+" ";
    mostrar("res19", r);
}

// 20
function ejercicio20(){
    let arr=["Java","HTML","CSS","JS","Python"];
    mostrar("res20", arr.join(" | "));
}