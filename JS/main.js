var bookName = document.getElementById("bookName")
var bookUrl = document.getElementById("bookUrl")
var tableData = document.getElementById("tableData")
var urlRegex = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/;
var bookList = []

if (localStorage.getItem("booksArray") != null) {
    bookList = JSON.parse(localStorage.getItem("booksArray"))
    displayBook(bookList)
}

function addBook() {
    if (!urlRegex.test(bookUrl.value)) {
    alert("Please enter a valid URL");
    return;
}
if (bookName.value.trim() === "") {
    alert("Please enter a book name");
    return;
}
    book = {
        name: bookName.value,
        url: bookUrl.value,
    }
    bookList.push(book)
    localStorage.setItem("booksArray", JSON.stringify(bookList))
    clearInputs()
    displayBook(bookList)
}

function clearInputs() {
    bookName.value = ""
    bookUrl.value = ""
}

function displayBook(booksArray) {
    var bookContainer = `<thead>
                <tr>
                    <th class="text-capitalize">index</th>
                    <th class="text-capitalize">website name</th>
                    <th class="text-capitalize">visit</th>
                    <th class="text-capitalize">delete</th>
                </tr>
            </thead>
            <tbody>
            `
    for (var i = 0; i < booksArray.length; i++) {
        bookContainer += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${booksArray[i].name}</td>
                    <td><a href="${booksArray[i].url}" target="_blank" class="btn btn-visit">
                    <i class="fa-solid fa-eye me-2"></i>Visit</a></td>
                    <td><button onclick="deleteBook(${i})" class="btn btn-delete"><i class="fa-solid fa-trash-can me-2"></i>Delete</button></td>
                </tr>
            `
    }
    bookContainer += `</tbody>`
    tableData.innerHTML = bookContainer

}

function deleteBook(bookIndex) {
    bookList.splice(bookIndex, 1)
    console.log(bookList);
    displayBook(bookList)
    localStorage.setItem("booksArray", JSON.stringify(bookList))

}