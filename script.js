// SIDEBAR DROPDOWN
const allDropdown = document.querySelectorAll('#sidebar .side-dropdown');

allDropdown.forEach(item=> {
	const a = item.parentElement.querySelector('a:first-child');
	a.addEventListener('click', function (e) {
		e.preventDefault();

        if(!this.classList.contains('active')) {
			allDropdown.forEach(i=> {
				const aLink = i.parentElement.querySelector('a:first-child');

				aLink.classList.remove('active');
				i.classList.remove('show');
			})
		}

        this.classList.toggle('active');
        item.classList.toggle('show');
    })
})


// Inisialisasi Flatpickr pada elemen input
flatpickr("#startDate", {
    dateFormat: "Y-m-d", // Format tanggal (Tahun-Bulan-Hari)
});

flatpickr("#endDate", {
    dateFormat: "Y-m-d", // Format tanggal (Tahun-Bulan-Hari)
});

// Event listener untuk tombol filter
document.getElementById('applyFilter').addEventListener('click', function () {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (startDate && endDate) {
        // Lakukan sesuatu dengan data startDate dan endDate
        alert(`Filter diterapkan dari ${startDate} sampai ${endDate}`);
    } else {
        alert("Harap pilih tanggal awal dan akhir.");
    }
});





// PROFILE DROPDOWN
const profile = document.querySelector('nav .profile');
const imgProfile = profile.querySelector('img');
const dropdownProfile = profile.querySelector(' .profile-link');

imgProfile.addEventListener('click', function () {
    dropdownProfile.classList.toggle('show');
})



window.addEventListener('click', function(e) {
    if(e.target !== imgProfile) {
        if(e.target !== dropdownProfile) {
            if(dropdownProfile.classList.contains('show')) {
                dropdownProfile.classList.remove('show')
            }
        }
    }
})


// ProgressBar
const allProgress = document.querySelector('main .card .progress');

allProgress.forEach(item=> {
    item.style.setProperty('')
})



