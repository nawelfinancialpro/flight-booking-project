let selectedBaseTotalEUR = 315;
let promoDiscountEUR = 0;

const currencyRates = {
    EUR: { rate: 1, symbol: '€' },
    DZD: { rate: 245, symbol: 'DZD' },
    USD: { rate: 1.08, symbol: '$' }
};

function formatMoney(amountInEUR) {
    const curr = document.getElementById('currencySelect').value;
    const converted = amountInEUR * currencyRates[curr].rate;
    if (curr === 'DZD') {
        return Math.round(converted).toLocaleString() + ' ' + currencyRates[curr].symbol;
    }
    return converted.toFixed(2) + ' ' + currencyRates[curr].symbol;
}

function selectCombination(btn, outDate, inDate, basePriceEUR) {
    document.querySelectorAll('.price-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    selectedBaseTotalEUR = basePriceEUR;
    document.getElementById('outDateLabel').innerText = outDate + ' 2026';
    document.getElementById('inDateLabel').innerText = inDate + ' 2026';
    document.getElementById('invoiceDates').innerText = `الذهاب: ${outDate} | الإياب: ${inDate}`;
    document.getElementById('modalDates').innerText = `${outDate} — ${inDate} 2026`;

    updateAllPrices();
}

function updateAllPrices() {
    document.querySelectorAll('.price-btn').forEach(btn => {
        const base = parseFloat(btn.getAttribute('data-base'));
        const isBest = btn.innerHTML.includes('الأرخص');
        btn.innerHTML = formatMoney(base) + (isBest ? ' (الأرخص ★)' : '');
    });

    const adults = parseInt(document.getElementById('adultCount').value) || 1;
    const children = parseInt(document.getElementById('childCount').value) || 0;
    const infants = parseInt(document.getElementById('infantCount').value) || 0;
    const cabinMultiplier = parseFloat(document.getElementById('cabinClass').value);

    const paxFactor = adults + (children * 0.75) + (infants * 0.10);

    const ticketTotalEUR = selectedBaseTotalEUR * cabinMultiplier * paxFactor;
    const taxesEUR = 70 * paxFactor;
    const netFareEUR = ticketTotalEUR - taxesEUR;

    const baggageVal = parseFloat(document.querySelector('input[name="baggage"]:checked').value) || 0;
    let addonsVal = 0;
    document.querySelectorAll('.extra-addon:checked').forEach(cb => {
        addonsVal += parseFloat(cb.value);
    });

    const totalExtrasEUR = (baggageVal + addonsVal) * (adults + children);
    let finalTotalEUR = ticketTotalEUR + totalExtrasEUR - promoDiscountEUR;
    if (finalTotalEUR < 0) finalTotalEUR = 0;

    document.getElementById('baseFareDisplay').innerText = formatMoney(netFareEUR);
    document.getElementById('taxesDisplay').innerText = formatMoney(taxesEUR);
    document.getElementById('extrasDisplay').innerText = formatMoney(totalExtrasEUR);
    document.getElementById('grandTotalDisplay').innerText = formatMoney(finalTotalEUR);
    document.getElementById('modalTotal').innerText = formatMoney(finalTotalEUR);
}

function swapAirports() {
    const fromSel = document.getElementById('fromAirport');
    const toSel = document.getElementById('toAirport');
    const temp = fromSel.value;
    fromSel.value = toSel.value;
    toSel.value = temp;
    updateRouteDisplay();
}

function updateRouteDisplay() {
    const fromText = document.getElementById('fromAirport').selectedOptions[0].text;
    const toText = document.getElementById('toAirport').selectedOptions[0].text;
    const routeStr = `${fromText} ⇄ ${toText}`;
    document.getElementById('routeSummaryText').innerText = 'المسار: ' + routeStr;
    document.getElementById('modalRoute').innerText = routeStr;
}

function applyPromo() {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'SKY20') {
        promoDiscountEUR = 20;
        document.getElementById('promoMsg').innerText = '✔ تم تفعيل خصم 20 € بنجاح!';
        document.getElementById('discountRow').style.display = 'flex';
        document.getElementById('discountDisplay').innerText = '- ' + formatMoney(20);
    } else {
        promoDiscountEUR = 0;
        document.getElementById('promoMsg').innerText = '✖ كود غير صالح (جربي SKY20)';
        document.getElementById('discountRow').style.display = 'none';
    }
    updateAllPrices();
}

function openTicketModal() {
    document.getElementById('ticketModal').style.display = 'flex';
}

function closeTicketModal() {
    document.getElementById('ticketModal').style.display = 'none';
}

function changeLanguage() {
    const lang = document.getElementById('langSelect').value;
    const htmlTag = document.documentElement;

    if (lang === 'ar') {
        htmlTag.dir = 'rtl';
        htmlTag.lang = 'ar';
        document.getElementById('mainTitle').innerText = 'احجز رحلتك الذهاب والإياب في شاشة واحدة';
        document.getElementById('subTitle').innerText = 'قارن الأسعار الإجمالية المباشرة واختر أفضل توليفة تواريخ بنقرة واحدة';
    } else if (lang === 'fr') {
        htmlTag.dir = 'ltr';
        htmlTag.lang = 'fr';
        document.getElementById('mainTitle').innerText = 'Réservez votre vol Aller-Retour sur un seul écran';
        document.getElementById('subTitle').innerText = 'Comparez les tarifs totaux en direct et choisissez vos dates en un clic';
    } else {
        htmlTag.dir = 'ltr';
        htmlTag.lang = 'en';
        document.getElementById('mainTitle').innerText = 'Book Your Round-Trip Flight on a Single Screen';
        document.getElementById('subTitle').innerText = 'Compare live total prices and pick your best date combination in one click';
    }
}