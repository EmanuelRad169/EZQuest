(function () {
  'use strict';
  document.addEventListener('click', async function (event) {
    var button = event.target.closest('[data-setup-add]');
    if (!button || button.disabled) return;
    var panel = button.closest('[data-setup-offer]');
    var status = panel.querySelector('[data-setup-status]');
    button.disabled = true;
    status.textContent = 'Adding accessory…';
    var added = false;
    try {
      var route = (window.EZRoutes || {}).cartAdd || '/cart/add';
      var response = await fetch(route + '.js', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: button.dataset.setupAdd, quantity: 1 }] })
      });
      if (!response.ok) throw new Error('add failed');
      added = true;
      status.textContent = 'Accessory added to your cart.';
      button.textContent = 'Added';
      document.dispatchEvent(new CustomEvent('cart:updated'));
      if (panel.closest('#cart-drawer') && window.refreshAndOpenCartDrawer) {
        var refreshed = await window.refreshAndOpenCartDrawer();
        if (refreshed === false) window.location.reload();
      } else {
        window.location.reload();
      }
    } catch (error) {
      // The mutation already succeeded: recover the view without offering a duplicate add.
      if (added) {
        window.location.reload();
        return;
      }
      status.textContent = 'Could not add this accessory. Please try again or view the product.';
      button.disabled = false;
    }
  });
}());
