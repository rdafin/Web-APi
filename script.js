const cardsContainer = document.getElementById("cards-container");
const statusMessage = document.getElementById("status-message");

const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchUsers() {
  try {
    // 1. Mengambil data dari API publik
    const response = await fetch(API_URL);

    // 2. Memeriksa status respons
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // 3. Mengubah respons menjadi data JavaScript (JSON)
    const users = await response.json();

    // Hapus pesan "Memuat data..." setelah berhasil
    statusMessage.textContent = "";

    // 4. Menampilkan minimal 6 data (endpoint ini memiliki 10 data, kita tampilkan semuanya atau bisa dibatasi dengan users.slice(0, 6))
    users.forEach((user) => {
      // Membuat elemen kartu secara dinamis
      const card = document.createElement("div");
      card.className = "user-card";

      // Elemen Nama
      const nameEl = document.createElement("h3");
      nameEl.textContent = user.name;

      // Elemen Email
      const emailEl = document.createElement("p");
      const emailLabel = document.createElement("strong");
      emailLabel.textContent = "Email: ";
      emailEl.appendChild(emailLabel);
      emailEl.appendChild(document.createTextNode(user.email));

      // Elemen Nama Perusahaan
      const companyEl = document.createElement("p");
      const companyLabel = document.createElement("strong");
      companyLabel.textContent = "Perusahaan: ";
      companyEl.appendChild(companyLabel);
      companyEl.appendChild(document.createTextNode(user.company.name));

      // Memasukkan seluruh informasi ke dalam kartu
      card.appendChild(nameEl);
      card.appendChild(emailEl);
      card.appendChild(companyEl);

      // Memasukkan kartu ke dalam wadah utama di halaman
      cardsContainer.appendChild(card);
    });

  } catch (error) {
    // 5. Error handling jika jaringan terputus atau URL salah
    console.error("Gagal mengambil data:", error);
    statusMessage.textContent = "Maaf, data gagal dimuat";
    statusMessage.classList.add("error-text");
  }
}

// Jalankan fungsi saat halaman dimuat
fetchUsers();