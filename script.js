// Data Mock
const currentState = {
    balance: 12450.00,
    transactions: [
        { id: 1, title: 'Netflix Subscription', date: 'Today, 10:42 AM', amount: -15.99, type: 'expense', icon: 'film-outline' },
        { id: 2, title: 'Freelance Payment', date: 'Yesterday, 4:30 PM', amount: 850.00, type: 'income', icon: 'briefcase-outline' },
        { id: 3, title: 'Grocery Store', date: 'Oct 24, 6:00 PM', amount: -64.20, type: 'expense', icon: 'cart-outline' },
        { id: 4, title: 'Electric Bill', date: 'Oct 22, 9:00 AM', amount: -120.50, type: 'expense', icon: 'flash-outline' }
    ]
};

// DOM Elements
const balanceEl = document.getElementById('main-balance');
const transactionListEl = document.getElementById('transaction-list');
const transferForm = document.getElementById('transfer-form');
const transferAmountInput = document.getElementById('transfer-amount');
const toastEl = document.getElementById('toast');

// Format Currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

// Render Functions
function updateBalance() {
    balanceEl.textContent = formatCurrency(currentState.balance);
}

function renderTransactions() {
    transactionListEl.innerHTML = '';
    
    currentState.transactions.forEach(t => {
        const isIncome = t.type === 'income';
        const amountClass = isIncome ? 'income' : 'expense';
        const amountSign = isIncome ? '+' : ''; // expenses usually displayed as negative in data or just neutral col

        const html = `
            <div class="transaction-item">
                <div class="t-left">
                    <div class="t-icon ${t.type}">
                        <ion-icon name="${t.icon}"></ion-icon>
                    </div>
                    <div class="t-info">
                        <h4>${t.title}</h4>
                        <p>${t.date}</p>
                    </div>
                </div>
                <div class="t-amount ${amountClass}">
                    ${amountSign}${formatCurrency(t.amount)}
                </div>
            </div>
        `;
        transactionListEl.insertAdjacentHTML('beforeend', html);
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    updateBalance();
    renderTransactions();
    
    // Animate numbers (simple visual effect)
    balanceEl.style.opacity = '0';
    setTimeout(() => {
        balanceEl.style.transition = 'opacity 0.5s';
        balanceEl.style.opacity = '1';
    }, 100);
});

// Transfer Logic
transferForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const amount = parseFloat(transferAmountInput.value);
    
    if (isNaN(amount) || amount <= 0) return;
    if (amount > currentState.balance) {
        showToast('Insufficient funds!', 'alert-circle');
        return;
    }

    // Update State
    currentState.balance -= amount;
    
    // Add new transaction
    const newTransaction = {
        id: Date.now(),
        title: 'Transfer to Friend',
        date: 'Just now',
        amount: -amount,
        type: 'expense',
        icon: 'paper-plane-outline'
    };
    
    currentState.transactions.unshift(newTransaction);
    
    // Update UI
    updateBalance();
    renderTransactions();
    
    // Reset Form
    transferAmountInput.value = '';
    
    // Feedback
    showToast(`Successfully sent ${formatCurrency(amount)}`);
});

// Toast Notification
function showToast(message, iconName = 'checkmark-circle') {
    const msgEl = document.getElementById('toast-message');
    const iconEl = toastEl.querySelector('ion-icon');
    
    msgEl.textContent = message;
    iconEl.setAttribute('name', iconName);
    
    if (iconName === 'alert-circle') {
        iconEl.style.color = 'var(--danger)';
    } else {
        iconEl.style.color = 'var(--success)';
    }

    toastEl.classList.add('show');
    
    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

// User Avatar Selection (Visual)
const avatars = document.querySelectorAll('.user-avatar:not(.add-new)');
avatars.forEach(avatar => {
    avatar.addEventListener('click', () => {
        avatars.forEach(a => a.classList.remove('selected'));
        avatar.classList.add('selected');
    });
});
