let isDarkMode = false;
let cardIndex = 0;

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    
    const button = document.getElementById('toggleModeBtn');
    if (isDarkMode) {
        button.textContent = 'Mode Pagi';
        button.style.backgroundColor = '#495057';
    } else {
        button.textContent = 'Mode Malam';
        button.style.backgroundColor = '#6c757d';
    }
}

function addCard() {
    cardIndex++;
    const container = document.getElementById('cardContainer');
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <h3>Card ${cardIndex}</h3>
        <p>Ini adalah card ke-${cardIndex}</p>
        <button class="delete-btn">Hapus Card</button>
    `;
    
    card.querySelector('.delete-btn').addEventListener('click', function() {
        container.removeChild(card);
    });
    
    container.appendChild(card);
}

function showPopupForm() {
    const popup = document.getElementById('popupForm');
    popup.style.display = 'flex';
}

function closePopupForm() {
    const popup = document.getElementById('popupForm');
    popup.style.display = 'none';
}

const komA = ["251402001", "251402004", "251402007", "251402010",
              "251402013", "251402016", "251402019", "251402022", 
              "251402026", "251402030", "251402033", "251402037",
              "251402040", "251402043", "251402046", "251402049",
              "251402052", "251402055", "251402058", "251402062",
              "251402066", "251402069", "251402072", "251402075",
              "251402078", "251402081", "251402084", "251402087", 
              "251402090", "251402095", "251402098", "251402101",
              "251402104", "251402107", "251402110", "251402113",
              "251402116", "251402119", "251402122", "251402125",
              "251402128", "251402131", "251402134", "251402137",
              "251402140", "251402145"];

const komB = ["251402002", "251402005", "251402008", "251402011", 
              "251402014", "251402017", "251402020", "251402023",
              "251402027", "251402031", "251402034", "251402038",
              "251402041", "251402044", "251402047", "251402050", 
              "251402053", "251402056", "251402059", "251402063", 
              "251402067", "251402070", "251402073", "251402076", 
              "251402079", "251402082", "251402085", "251402088", 
              "251402092", "251402096", "251402099", "251402102", 
              "251402105", "251402108", "251402111", "251402114",
              "251402117", "251402120", "251402123", "251402126",
              "251402129", "251402132", "251402135", "251402138",
              "251402141", "251402147"];

const komC = ["251402003", "251402006", "251402009", "251402012", 
              "251402015", "251402018", "251402021", "251402024", 
              "251402028", "251402032", "251402035", "251402039", 
              "251402042", "251402045", "251402048", "251402051",
              "251402054", "251402057", "251402060", "251402064",
              "251402068", "251402071", "251402074", "251402077",
              "251402080", "251402083", "251402086", "251402089", 
              "251402093", "251402097", "251402100", "251402103",
              "251402106", "251402109", "251402112", "251402115",
              "251402118", "251402121", "251402124", "251402127",
              "251402130", "251402133", "251402136", "251402139", 
              "251402144"];
function cekKOM() {
    let nim = prompt("Masukkan NIM Mahasiswa TI:");
    
    if (!nim) {
        alert("NIM tidak boleh kosong!");
        return;
    }

    nim = nim.trim();

    if (komA.includes(nim)) {
        alert("NIM " + nim + " berada di KOM A");
    } else if (komB.includes(nim)) {
        alert("NIM " + nim + " berada di KOM B");
    } else if (komC.includes(nim)) {
        alert("NIM " + nim + " berada di KOM C");
    } else {
        alert("NIM " + nim + " tidak terdaftar di data KOM");
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('toggleModeBtn').addEventListener('click', toggleDarkMode);
    document.getElementById('addCardBtn').addEventListener('click', addCard);
    document.getElementById('showFormBtn').addEventListener('click', showPopupForm);
    document.getElementById('closeFormBtn').addEventListener('click', closePopupForm);
    document.getElementById('checkKomBtn').addEventListener('click', cekKOM);
 
    document.getElementById('popupForm').addEventListener('click', function(e) {
        if (e.target === this) {
            closePopupForm();
        }
    });
  
    document.getElementById('userForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert("Form berhasil dikirim!");
        closePopupForm();
    });
});