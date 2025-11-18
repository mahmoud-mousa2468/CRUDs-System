var prodName = document.getElementById('productName')
var prodPrice = document.getElementById('productPrice')
var prodCate = document.getElementById('productCategory')
var prodDesc = document.getElementById('productDesc')
var prodImage = document.getElementById('productImage')
var searchInput = document.getElementById('searchInput')
var btnAdd = document.getElementById("addBtn")
var btnUpdate = document.getElementById("updateBtn")
var index;
var prodsData = []

if (localStorage.getItem("prodArray") !== null) {
    prodsData = JSON.parse(localStorage.getItem('prodArray'))
}

displayData()
function addproduct() {
    if (
        validationFun(prodName, 'msgName') &
        validationFun(prodPrice, 'msgPrice') &
        validationFun(prodCate, 'msgCategory') &
        validationFun(prodDesc, 'msgDescription') &
        validationFun(prodImage, 'msgImage')
    ) {
        var prod = {
            name: prodName.value,
            price: prodPrice.value,
            category: prodCate.value,
            description: prodDesc.value,
            image: prodImage.files[0]?.name ? `img/${prodImage.files[0]?.name}` : `img/download (1).jfif`
        }
        prodsData.push(prod)
        localStorage.setItem('prodArray', JSON.stringify(prodsData))
        displayData()
        clearInputs()
    }
}

// it fuction that take all input and the id of msg Paragrah
// and use input toget it's id and access the specific regex
// then test based on input value then take action
// this function will call at every oninput event and call when user click the 
// add button cause nothing will happen unless all input is right

function validationFun(ele, msgId) {
    var regex = {
        productName: /^[A-Za-z]{3,8}$/,
        productPrice: /^[1-9][0-9]{1,5}$/,
        productCategory: /^(tv|AirConditionar|LapTop)$/i,
        productDesc: /^.{3,}$/m,
        productImage: /^.+\.(jpg|png|avif|jpeg|svg|jfif)$/
    }
    var msg = document.getElementById(msgId)
    if (regex[ele.id].test(ele.value)) {
        ele.classList.add("is-valid")
        ele.classList.remove("is-invalid")
        msg.classList.add("d-none")
        return true
    } else {
        ele.classList.add("is-invalid")
        ele.classList.remove("is-valid")
        msg.classList.remove("d-none")
        return false
    }
}

function clearInputs() {
    prodName.value = null,
        prodPrice.value = null,
        prodCate.value = null,
        prodDesc.value = null,
        prodImage.value = null
    prodName.classList.remove("is-valid")
    prodPrice.classList.remove("is-valid")
    prodCate.classList.remove("is-valid")
    prodDesc.classList.remove("is-valid")
    prodImage.classList.remove("is-valid")

}

function setProductData(indexEle) {
    prodName.value=prodsData[indexEle].name
    prodPrice.value=prodsData[indexEle].price
    prodCate.value=prodsData[indexEle].category
    prodDesc.value=prodsData[indexEle].description
    btnAdd.classList.add('d-none')
    btnUpdate.classList.remove('d-none')
    prodImage.disabled = true;
    index=indexEle;
}
function updateproduct(){
    var prod = {
        name: prodName.value,
        price: prodPrice.value,
        category: prodCate.value,
        description: prodDesc.value,
        image:prodsData[index].image
    }
prodsData.splice(index,1,prod)
localStorage.setItem('prodArray', JSON.stringify(prodsData))
btnAdd.classList.remove('d-none')
    btnUpdate.classList.add('d-none')
    prodImage.disabled = false;
    displayData()
    clearInputs()
}
function displayData() {
    var container = '';
    var term = searchInput.value
    for (let i = 0; i < prodsData.length; i++) {
        if (prodsData[i].name.toLowerCase().includes(term.toLowerCase()) == true) {
            container += `<tr>
        <td>${i + 1}</td>
        <td>${prodsData[i].name}</td>
        <td>${prodsData[i].price}</td>
        <td>${prodsData[i].category}</td>
        <td>${prodsData[i].description}</td>
        <td>${prodsData[i].description}</td>
        <td><img src="${prodsData[i].image}" alt="1" width="100px"></td>
        <td>
          <button onclick="deleteproduct(${i})" class="btn btn-outline-danger text-capitalize btn-sm">delete</button>
          <button onclick="setProductData(${i})" class="btn btn-outline-warning text-capitalize btn-sm">update</button>

        </td>
      </tr>`
        }
    }
    document.getElementById('tbody').innerHTML = container
}

function deleteproduct(objIndex) {
    prodsData.splice(objIndex, 1)
    localStorage.setItem('prodArray', JSON.stringify(prodsData))
    displayData()
}