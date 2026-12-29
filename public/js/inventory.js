class RoadTripInventory {
    constructor() {
        this.inventoryData = null;
        this.currentFilter = 'all';
        this.items = [];
        this.categories = [];

        this.loadInventoryData();
    }

    loadInventoryData() {
        fetch('/assets/data/inventory.json')
          .then(response => {
            if (!response.ok) throw new Error('Inventory unavailable');
            return response.json();
          })
          .then(data => {
            this.inventoryData = data;
            this.items = [...this.inventoryData.inventoryItems];
            this.categories = this.inventoryData.categories;
            this.init();
          })
          .catch(error => console.error('Error loading JSON:', error));
    }

    init() {
        this.renderCategoryFilters();
        this.renderInventoryGrid();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const categoryContainer = document.getElementById('category-filters');
        const allItemsBtn = document.querySelector('[data-category="all"]');

        if (allItemsBtn) {
            allItemsBtn.addEventListener('click', () => {
                this.handleCategoryFilter(allItemsBtn);
            });
        }

        if (categoryContainer) {
            categoryContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('filter-btn')) {
                    this.handleCategoryFilter(e.target);
                }
            });
        }

        const inventoryGrid = document.getElementById('inventory-grid');
        if (inventoryGrid) {
            inventoryGrid.addEventListener('click', (e) => {
                const itemCard = e.target.closest('.item-card');
                if (itemCard && itemCard.dataset.itemId) {
                    this.toggleItemPacked(parseInt(itemCard.dataset.itemId, 10));
                }
            });
        }
    }

    renderCategoryFilters() {
        const container = document.getElementById('category-filters');
        if (!container) return;

        const uniqueCategories = [...new Set(this.items.map(item => item.category))];

        container.replaceChildren();
        uniqueCategories.forEach(categoryName => {
            const category = this.categories.find(cat => cat.name === categoryName);
            if (!category) return;

            const button = document.createElement('button');
            button.className = 'filter-btn';
            button.dataset.category = category.name;
            button.textContent = `${category.icon} ${this.capitalizeFirst(category.name)}`;
            container.appendChild(button);
        });
    }

    handleCategoryFilter(button) {
        if (!button) return;

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');
        this.currentFilter = button.dataset.category || 'all';
        this.renderInventoryGrid();
    }

    getFilteredItems() {
        let filteredItems = [...this.items];

        if (this.currentFilter && this.currentFilter !== 'all') {
            filteredItems = filteredItems.filter(item => item.category === this.currentFilter);
        }

        return filteredItems;
    }

    renderInventoryGrid() {
        const grid = document.getElementById('inventory-grid');
        if (!grid) return;

        const filteredItems = this.getFilteredItems();
        grid.replaceChildren();

        if (filteredItems.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'no-items';
            empty.style.gridColumn = '1 / -1';
            empty.style.textAlign = 'center';
            empty.style.padding = '2rem';
            empty.style.color = '#8B4513';
            const icon = document.createElement('div');
            icon.style.fontSize = '3rem';
            icon.style.marginBottom = '1rem';
            icon.textContent = '🔍';
            const title = document.createElement('h3');
            title.textContent = 'No items found';
            const hint = document.createElement('p');
            hint.textContent = 'Try adjusting your search or filter criteria';
            empty.append(icon, title, hint);
            grid.appendChild(empty);
            return;
        }

        filteredItems.forEach(item => {
            grid.appendChild(this.createItemElement(item));
        });

        grid.style.display = 'grid';
    }

    createItemElement(item) {
        const category = this.categories.find(cat => cat.name === item.category);
        const div = document.createElement('div');

        div.className = `item-card ${item.packed ? 'packed' : ''}`;
        div.dataset.itemId = item.id.toString();

        const packedStatus = item.packed ? 'Ongoing' : 'Finished';
        const photoUrl = safeAssetUrl(item.photo);

        const header = document.createElement('div');
        header.className = 'item-header';

        const img = document.createElement('img');
        img.className = 'item-img';
        if (photoUrl) img.src = photoUrl;
        img.alt = item.name || '';

        const info = document.createElement('div');
        info.className = 'item-info';
        const name = document.createElement('h3');
        name.className = 'item-name';
        name.textContent = item.name || '';
        const subname = document.createElement('h7');
        subname.className = 'item-subname';
        subname.textContent = item.subname ? item.subname : '';
        info.append(name, subname);
        header.append(img, info);

        const description = document.createElement('p');
        description.className = 'item-description';
        description.textContent = item.description || '';

        const status = document.createElement('div');
        status.className = 'item-status';
        const icon = document.createElement('div');
        icon.className = 'item-icon';
        icon.textContent = category ? category.icon : '📦';
        const badge = document.createElement('span');
        badge.className = 'essential-badge';
        badge.textContent = this.capitalizeFirst(item.category);
        const pack = document.createElement('span');
        pack.className = `pack-status ${item.packed ? 'packed' : 'unpacked'}`;
        pack.textContent = packedStatus;
        status.append(icon, badge, pack);

        div.append(header, description, status);
        return div;
    }

    toggleItemPacked(itemId) {
        const item = this.items.find(entry => entry.id === itemId);
        if (!item) return;

        item.packed = !item.packed;

        const card = document.querySelector(`[data-item-id="${itemId}"]`);
        if (card) {
            card.classList.toggle('packed', item.packed);

            const statusElement = card.querySelector('.pack-status');
            if (statusElement) {
                statusElement.textContent = item.packed ? 'Ongoing' : 'Finished';
                statusElement.className = `pack-status ${item.packed ? 'packed' : 'unpacked'}`;
            }

            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }
    }

    capitalizeFirst(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.inventoryApp = new RoadTripInventory();
});
