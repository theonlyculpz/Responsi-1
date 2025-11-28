let dataMahasiswa = [];
let editIndex = -1;

document.getElementById("formMahasiswa").addEventListener("submit", function(e){
  e.preventDefault();

  let newData = {
    nim: document.getElementById("nim").value,
    nama: document.getElementById("nama").value,
    jk: document.getElementById("jk").value,
    ttl: document.getElementById("ttl").value,
    agama: document.getElementById("agama").value,
    alamat: document.getElementById("alamat").value,
    prodi: document.getElementById("prodi").value,
    fakultas: document.getElementById("fakultas").value,
    status: true
  };

  dataMahasiswa.push(newData);
  tampilkanData();
  this.reset();
});

// SEARCH
document.getElementById("search").addEventListener("keyup", tampilkanData);

function tampilkanData() {
  let tbody = document.querySelector("#tableMahasiswa tbody");
  let keyword = document.getElementById("search").value.toLowerCase();

  tbody.innerHTML = "";

  dataMahasiswa
    .filter(mhs => 
      mhs.nim.toLowerCase().includes(keyword) ||
      mhs.nama.toLowerCase().includes(keyword) ||
      mhs.fakultas.toLowerCase().includes(keyword)
    )
    .forEach((mhs, index) => {
      tbody.innerHTML += `
        <tr>
          <td>${mhs.nim}</td>
          <td>${mhs.nama}</td>
          <td>${mhs.jk}</td>
          <td>${mhs.ttl}</td>
          <td>${mhs.agama}</td>
          <td>${mhs.alamat}</td>
          <td>${mhs.prodi}</td>
          <td>${mhs.fakultas}</td>

          <td>
            <button 
              class="btn-status ${mhs.status ? 'status-aktif' : 'status-nonaktif'}"
              onclick="toggleStatus(${index})">
              ${mhs.status ? 'Aktif' : 'Tidak aktif'}
            </button>
          </td>

          <td>
            <button onclick="editData(${index})" class="btn">Edit</button>
            <button onclick="hapusData(${index})" class="btn-cancel">Hapus</button>
          </td>
        </tr>
      `;
    });
}

function toggleStatus(index){
  dataMahasiswa[index].status = !dataMahasiswa[index].status;
  tampilkanData();
}

function editData(index) {
  editIndex = index;
  document.getElementById("modalEdit").style.display = "block";

  let m = dataMahasiswa[index];

  document.getElementById("editNim").value = m.nim;
  document.getElementById("editNama").value = m.nama;
  document.getElementById("editJK").value = m.jk;
  document.getElementById("editTTL").value = m.ttl;
  document.getElementById("editAgama").value = m.agama;
  document.getElementById("editAlamat").value = m.alamat;
  document.getElementById("editProdi").value = m.prodi;
  document.getElementById("editFakultas").value = m.fakultas;
}

document.getElementById("saveEdit").addEventListener("click", function() {
  dataMahasiswa[editIndex] = {
    ...dataMahasiswa[editIndex],
    nim: document.getElementById("editNim").value,
    nama: document.getElementById("editNama").value,
    jk: document.getElementById("editJK").value,
    ttl: document.getElementById("editTTL").value,
    agama: document.getElementById("editAgama").value,
    alamat: document.getElementById("editAlamat").value,
    prodi: document.getElementById("editProdi").value,
    fakultas: document.getElementById("editFakultas").value
  };

  tampilkanData();
  document.getElementById("modalEdit").style.display = "none";
});

function hapusData(index) {
  if (confirm("Yakin ingin menghapus data?")) {
    dataMahasiswa.splice(index, 1);
    tampilkanData();
  }
}

document.getElementById("closeModal").addEventListener("click", function(){
  document.getElementById("modalEdit").style.display = "none";
});