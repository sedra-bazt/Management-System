let total=document.getElementById("total");
let title=document.getElementById("title");
let price=document.getElementById("price");
let discount=document.getElementById("discount");
let taxes=document.getElementById("taxs");
let ads=document.getElementById("ads");
let count=document.getElementById("count");
let create=document.getElementById("create");
console.log(create)
let category=document.getElementById("category");
let table=document.getElementById("body");

let mood="create";

let totdo;

//get total

function getTotal(){
    if(price.value!=""){
        let result=(Number(price.value)+Number( taxes.value)+Number(ads.value))-Number(discount.value);
        total.innerHTML=result;
        total.style.background="green";
        
    }else{
        total.innerHTML="";
        total.style.background="red";

    }
}


//create product
    let newproduct;
    if(localStorage.product!=null){
    newproduct=JSON.parse(localStorage.product)
    }
    else{
        newproduct=[];

    }

    create.addEventListener("click", () => {
    // 1. تجميع البيانات في كائن واحد
    const obproduct = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        category: category.value.toLowerCase()
    };

    // 2. التحقق من أن الحقول الأساسية ليست فارغة (Validation)
    if (title.value != '' && price.value != '' && category.value != '') {

        if (mood === "create") {
            // --- وضعية الإنشاء ---
            if (count.value > 1000) {
                Swal.fire({ title: "The number is too big!" });
                return; // نوقف التنفيذ إذا كان العدد ضخم جداً
            }

            // إضافة منتج واحد أو أكثر بناءً على العدد
            let num = count.value > 1 ? count.value : 1;
            for (let i = 0; i < num; i++) {
                newproduct.push(obproduct);
            }
        } else {
            // --- وضعية التحديث (Update) ---
            newproduct[totdo] = obproduct; // استبدال القديم بالجديد
            mood = "create";              // إعادة الحالة للوضع الافتراضي
            create.innerHTML = "create";  // تغيير نص الزر
            count.style.display = "block"; // إظهار حقل العدد مجدداً
        }

        // 3. الحفظ في LocalStorage وتحديث الشاشة (يحدث فقط إذا نجح الـ Validation)
        localStorage.setItem('product', JSON.stringify(newproduct));
        
        clrar();    // تأكد أن الدالة مكتوبة clear() في ملفك الأصلي
        showdata(); // تحديث الجدول
        
        scroll({
            top: 244,
            behavior: "smooth"
        });

    } else {
        // إذا كانت الحقول فارغة
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please fill all fields!',
        });
    }
});

// clear input

function clrar(){
    total.innerHTML="";
    title.value="";
    price.value="";
    ads.value="";
    taxes.value="";
    discount.value="";
    count.value="";
    category.value="";
}

//Read data

function showdata(){
    getTotal()
    let newTable="";
    for(let i=0;i<newproduct.length;i++){
         newTable+= `
              <tr>
                  <td>${i}</td>
                  <td>${newproduct[i].title}</td>
                  <td>${newproduct[i].price}</td>
                  <td>${newproduct[i].taxes}</td>
                  <td>${newproduct[i].ads}</td>
                  <td>${newproduct[i].discount}</td>
                  <td>${newproduct[i].total}</td>
                  <td>${newproduct[i].category}</td>
                  <td><button  id="update" onclick="updateData(${i})">update</button></td>
                  <td><button id="delete" onclick="Delete(${i})">delete</button></td>
  
              </tr>
      `
     
    }
  table.innerHTML=newTable
  
if(newproduct.length>0){
    document.getElementById("All").innerHTML=`<button onclick="deleteAll()" >deleteAll (${newproduct.length})</button>`
    
}else{
    document.getElementById("All").innerHTML=''
}


}

showdata();

// delete
function Delete(i){

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
            newproduct.splice(i,1)
            localStorage.product=JSON.stringify(newproduct);
            showdata()
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
          });
        }
      });


    
}



// function Delete(i){

//    alert("do you want delet it")
//             newproduct.splice(i,1)
//             localStorage.product=JSON.stringify(newproduct);
//             showdata()
// }

function deleteAll(){

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        console.log(result)
        if (result.isConfirmed) {
            localStorage.clear()
            newproduct.splice(0)
            showdata()

          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
            
          });
        }
      });
}

// updateData
function updateData(i){
    title.value = newproduct[i].title;
    price.value = newproduct[i].price;
    taxes.value = newproduct[i].taxes;
    ads.value = newproduct[i].ads;
    discount.value = newproduct[i].discount;
    category.value = newproduct[i].category;
    
    // تغيير نص الزر الرئيسي
    create.innerHTML = "Update"; 
    
    getTotal();
    count.style.display = "none";
    mood = "update"; // تأكد أن هذه الكلمة مطابقة لما في الـ addEventListener
    totdo = i;
    
    scroll({
        top: 0,
        behavior: "smooth"
    });
}

// get search mood

let listsearch;
function searchMood(id){
    let search=document.getElementById("search");
if(id==="searchtitle"){
    listsearch="title";
}else{
    listsearch="category";
    
}
search.placeholder=`search by ${listsearch} `;
search.focus();
search.value="";
showdata()
}


function searchData(value){
    let newTable='';

for(let i=0;i<newproduct.length;i++){
   if(listsearch=="title"){
    if(newproduct[i].title.includes(value.toLowerCase())){
        newTable+= `
        <tr>
            <td>${i}</td>
            <td>${newproduct[i].title}</td>
            <td>${newproduct[i].price}</td>
            <td>${newproduct[i].taxes}</td>
            <td>${newproduct[i].ads}</td>
            <td>${newproduct[i].discount}</td>
            <td>${newproduct[i].total}</td>
            <td>${newproduct[i].category}</td>
            <td><button  id="update" onclick="updateData(${i})">update</button></td>
            <td><button id="delete" onclick="Delete(${i})">delete</button></td>
        </tr>
`
    }

   }else{
    if(newproduct[i].category.includes(value.toLowerCase())){
        newTable+= `
        <tr>
            <td>${i}</td>
            <td>${newproduct[i].title}</td>
            <td>${newproduct[i].price}</td>
            <td>${newproduct[i].taxes}</td>
            <td>${newproduct[i].ads}</td>
            <td>${newproduct[i].discount}</td>
            <td>${newproduct[i].total}</td>
            <td>${newproduct[i].category}</td>
            <td><button  id="update" onclick="updateData(${i})">update</button></td>
            <td><button id="delete" onclick="Delete(${i})">delete</button></td>

        </tr>
`
    }
   }
    table.innerHTML=newTable

}

}





