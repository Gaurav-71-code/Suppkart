// Sidebar toggle
const sidebar = {
	panel: null,
	overlay: null,
	init() {
		this.panel = document.querySelector('.sidebar');
		this.overlay = document.querySelector('.sidebar-overlay');
		const openBtn = document.querySelector('[data-open-sidebar]');
		const closeBtn = document.querySelector('[data-close-sidebar]');
		openBtn && openBtn.addEventListener('click', () => this.open());
		closeBtn && closeBtn.addEventListener('click', () => this.close());
		this.overlay && this.overlay.addEventListener('click', () => this.close());
	},
	open() {
		if (!this.panel) return;
		this.panel.classList.add('open');
		this.overlay && this.overlay.classList.add('show');
	},
	close() {
		if (!this.panel) return;
		this.panel.classList.remove('open');
		this.overlay && this.overlay.classList.remove('show');
	}
};

// Modal auth
const authModal = {
	overlay: null,
	loginTab: null,
	signupTab: null,
	init() {
		this.overlay = document.querySelector('#authModal');
		const openBtn = document.querySelector('[data-open-auth]');
		const closeBtn = document.querySelector('[data-close-auth]');
		openBtn && openBtn.addEventListener('click', () => this.open());
		closeBtn && closeBtn.addEventListener('click', () => this.close());
		this.overlay && this.overlay.addEventListener('click', (e) => {
			if (e.target === this.overlay) this.close();
		});
		// tabs
		const tabLogin = document.querySelector('[data-tab="login"]');
		const tabSignup = document.querySelector('[data-tab="signup"]');
		const panelLogin = document.querySelector('#panel-login');
		const panelSignup = document.querySelector('#panel-signup');
		function activate(which) {
			if (!tabLogin || !tabSignup || !panelLogin || !panelSignup) return;
			tabLogin.classList.toggle('active', which === 'login');
			tabSignup.classList.toggle('active', which === 'signup');
			panelLogin.classList.toggle('active', which === 'login');
			panelSignup.classList.toggle('active', which === 'signup');
		}
		tabLogin && tabLogin.addEventListener('click', () => activate('login'));
		tabSignup && tabSignup.addEventListener('click', () => activate('signup'));
		activate('login');
	},
	open() { this.overlay && this.overlay.classList.add('show'); },
	close() { this.overlay && this.overlay.classList.remove('show'); }
};

// Product tabs (for Product.html)
function initProductTabs() {
	const tabs = document.querySelectorAll('[data-product-tab]');
	const panels = document.querySelectorAll('[data-product-panel]');
	if (!tabs.length || !panels.length) return;
	tabs.forEach(tab => {
		tab.addEventListener('click', () => {
			tabs.forEach(t => t.classList.remove('active'));
			panels.forEach(p => p.classList.remove('active'));
			tab.classList.add('active');
			const id = tab.getAttribute('data-product-tab');
			const panel = document.querySelector(`[data-product-panel="${id}"]`);
			panel && panel.classList.add('active');
		});
	});
	const first = tabs[0];
	first && first.click();
}

// Cart page logic
const cart = {
	init() {
		// qty controls
		document.querySelectorAll('.qty').forEach(q => {
			const minus = q.querySelector('[data-minus]');
			const plus = q.querySelector('[data-plus]');
			const input = q.querySelector('input');
			minus && minus.addEventListener('click', () => {
				const v = Math.max(1, (parseInt(input.value || '1', 10) - 1));
				input.value = String(v);
				updateSummary();
			});
			plus && plus.addEventListener('click', () => {
				const v = Math.min(99, (parseInt(input.value || '1', 10) + 1));
				input.value = String(v);
				updateSummary();
			});
		});
		// coupon
		const btn = document.querySelector('[data-apply-coupon]');
		btn && btn.addEventListener('click', applyCoupon);
		updateSummary();
	}
};

let couponApplied = null;
function calculateTotals() {
	// naive calculation based on DOM
	let subtotal = 0;
	document.querySelectorAll('.cart-item').forEach(item => {
		const price = parseFloat(item.getAttribute('data-price') || '0');
		const qty = parseInt(item.querySelector('.qty input')?.value || '1', 10);
		subtotal += price * qty;
	});
	let discount = 0;
	if (couponApplied === 'FIT10') discount = subtotal * 0.10;
	if (couponApplied === 'NEW20') discount = subtotal * 0.20;
	const shipping = subtotal > 499 ? 0 : 49;
	const total = Math.max(0, subtotal - discount) + shipping;
	return { subtotal, discount, shipping, total };
}
function updateSummary() {
	const s = calculateTotals();
	const fmt = (n) => `₹${n.toFixed(2)}`;
	document.querySelector('[data-subtotal]') && (document.querySelector('[data-subtotal]').textContent = fmt(s.subtotal));
	document.querySelector('[data-discount]') && (document.querySelector('[data-discount]').textContent = `- ${fmt(s.discount)}`);
	document.querySelector('[data-shipping]') && (document.querySelector('[data-shipping]').textContent = fmt(s.shipping));
	document.querySelector('[data-total]') && (document.querySelector('[data-total]').textContent = fmt(s.total));
}
function applyCoupon() {
	const input = document.querySelector('[data-coupon-input]');
	const code = (input?.value || '').trim().toUpperCase();
	if (!code) { alert('Enter a coupon code'); return; }
	if (['FIT10','NEW20'].includes(code)) {
		couponApplied = code;
		updateSummary();
		alert('Coupon applied');
	} else {
		alert('Invalid coupon');
	}
}

// Init on DOM ready
window.addEventListener('DOMContentLoaded', () => {
	sidebar.init();
	authModal.init();
	initProductTabs();
	cart.init();
});

