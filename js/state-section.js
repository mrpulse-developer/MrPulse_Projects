    // DATA: 28 States + 8 Union Territories (total 36)
    // image uses placeholder; बदल कर असली image URLs लगा लो (या JSON फाइल से fetch करो)
    const statesData = [
      // --- 28 States ---
      { name:"Andhra Pradesh", type:"State", image:"https://via.placeholder.com/600x360?text=Andhra+Pradesh", famous:"Tirupati, Beaches, Telugu cuisine" },
      { name:"Arunachal Pradesh", type:"State", image:"https://via.placeholder.com/600x360?text=Arunachal+Pradesh", famous:"Himalayan landscapes, Tribal culture" },
      { name:"Assam", type:"State", image:"https://via.placeholder.com/600x360?text=Assam", famous:"Tea gardens, Kamakhya Temple" },
      { name:"Bihar", type:"State", image:"https://via.placeholder.com/600x360?text=Bihar", famous:"Buddhist sites, Nalanda" },
      { name:"Chhattisgarh", type:"State", image:"https://via.placeholder.com/600x360?text=Chhattisgarh", famous:"Waterfalls, Tribal arts" },
      { name:"Goa", type:"State", image:"https://via.placeholder.com/600x360?text=Goa", famous:"Beaches, Nightlife, Seafood" },
      { name:"Gujarat", type:"State", image:"https://via.placeholder.com/600x360?text=Gujarat", famous:"Rann of Kutch, Gir lions" },
      { name:"Haryana", type:"State", image:"https://via.placeholder.com/600x360?text=Haryana", famous:"Heritage villages, Festivals" },
      { name:"Himachal Pradesh", type:"State", image:"https://via.placeholder.com/600x360?text=Himachal+Pradesh", famous:"Hill stations, Trekking" },
      { name:"Jharkhand", type:"State", image:"https://via.placeholder.com/600x360?text=Jharkhand", famous:"Forests, Waterfalls" },
      { name:"Karnataka", type:"State", image:"https://via.placeholder.com/600x360?text=Karnataka", famous:"Bengaluru, Hampi, Coorg" },
      { name:"Kerala", type:"State", image:"https://via.placeholder.com/600x360?text=Kerala", famous:"Backwaters, Ayurveda, Beaches" },
      { name:"Madhya Pradesh", type:"State", image:"https://via.placeholder.com/600x360?text=Madhya+Pradesh", famous:"Khajuraho, National parks" },
      { name:"Maharashtra", type:"State", image:"https://via.placeholder.com/600x360?text=Maharashtra", famous:"Mumbai, Ajanta & Ellora" },
      { name:"Manipur", type:"State", image:"https://via.placeholder.com/600x360?text=Manipur", famous:"Loktak Lake, Dance" },
      { name:"Meghalaya", type:"State", image:"https://via.placeholder.com/600x360?text=Meghalaya", famous:"Living root bridges, Shillong" },
      { name:"Mizoram", type:"State", image:"https://via.placeholder.com/600x360?text=Mizoram", famous:"Hills, Tribal festivals" },
      { name:"Nagaland", type:"State", image:"https://via.placeholder.com/600x360?text=Nagaland", famous:"Hornbill Festival, Naga tribes" },
      { name:"Odisha", type:"State", image:"https://via.placeholder.com/600x360?text=Odisha", famous:"Jagannath Temple, Beaches" },
      { name:"Punjab", type:"State", image:"https://via.placeholder.com/600x360?text=Punjab", famous:"Golden Temple, Cuisine" },
      { name:"Rajasthan", type:"State", image:"https://via.placeholder.com/600x360?text=Rajasthan", famous:"Palaces, Desert, Jaipur" },
      { name:"Sikkim", type:"State", image:"https://via.placeholder.com/600x360?text=Sikkim", famous:"Himalayan views, Monasteries" },
      { name:"Tamil Nadu", type:"State", image:"https://via.placeholder.com/600x360?text=Tamil+Nadu", famous:"Temples, Chennai, Cuisine" },
      { name:"Telangana", type:"State", image:"https://via.placeholder.com/600x360?text=Telangana", famous:"Hyderabad, Charminar" },
      { name:"Tripura", type:"State", image:"https://via.placeholder.com/600x360?text=Tripura", famous:"Palaces, Temples" },
      { name:"Uttar Pradesh", type:"State", image:"https://via.placeholder.com/600x360?text=Uttar+Pradesh", famous:"Taj Mahal, Varanasi" },
      { name:"Uttarakhand", type:"State", image:"https://via.placeholder.com/600x360?text=Uttarakhand", famous:"Himalayan pilgrimages, Hill stations" },
      { name:"West Bengal", type:"State", image:"https://via.placeholder.com/600x360?text=West+Bengal", famous:"Kolkata, Sundarbans" },

      // --- 8 Union Territories ---
      { name:"Andaman & Nicobar", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Andaman+%26+Nicobar", famous:"Beaches, Scuba diving" },
      { name:"Chandigarh", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Chandigarh", famous:"Modern architecture, Gardens" },
      { name:"Dadra & Nagar Haveli", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Dadra+%26+Nagar+Haveli", famous:"Nature, Tribal culture" },
      { name:"Daman & Diu", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Daman+%26+Diu", famous:"Beaches, Portuguese heritage" },
      { name:"Lakshadweep", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Lakshadweep", famous:"Atolls, Water sports" },
      { name:"Delhi (NCT)", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Delhi+%28NCT%29", famous:"Historic monuments, Street food" },
      { name:"Puducherry", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Puducherry", famous:"French quarters, Beaches" },
      { name:"Ladakh", type:"Union Territory", image:"https://via.placeholder.com/600x360?text=Ladakh", famous:"High-altitude deserts, Monasteries" }
    ];

    // initial limit: show first 8 cards (you can change to 8 states + 8 UT mixing if you prefer)
    let initialLimit = 8;
    const grid = document.getElementById('stateGrid');
    const viewAllBtn = document.getElementById('viewAllBtn');

    function renderCards(limit){
      grid.innerHTML = "";
      // slice the array to limit items
      const list = statesData.slice(0, limit);
      list.forEach(item => {
        const card = document.createElement('article');
        card.className = 'state-card';

        card.innerHTML = `
          <img class="state-img" src="${item.image}" alt="${escapeHtml(item.name)}">
          <div class="card-body">
            <h3 class="state-name">${escapeHtml(item.name)}</h3>
            <p class="state-famous">${escapeHtml(item.famous)}</p>
            <div class="card-tags">
              <span class="tag">${escapeHtml(item.type)}</span>
              <span class="tag">Read More →</span>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
    }

    // simple helper to avoid accidental HTML injection from data
    function escapeHtml(str){
      return String(str).replace(/[&<>"']/g, function(m){
        return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m];
      });
    }

    // initial render
    renderCards(initialLimit);

    // when user clicks View All States, show everything and hide button
    viewAllBtn.addEventListener('click', function(){
      renderCards(statesData.length);
      viewAllBtn.style.display = 'none';
    });

    // OPTIONAL: keyboard accessible: Enter on button triggers click
    viewAllBtn.addEventListener('keydown', function(e){
      if(e.key === 'Enter') viewAllBtn.click();
    });