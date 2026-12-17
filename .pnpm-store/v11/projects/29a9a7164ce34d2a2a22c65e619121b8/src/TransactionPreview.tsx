import { useState } from 'react'
const usd = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value / 100)

const catalog = [
 { id: 'camera', name: 'Camera', price: 150000 },
 { id: 'headphones', name: 'Headphones', price: 30000 },
]
const checkoutChoices = {
 'Payment': ['Visa •••• 4242 · Alex Morgan · exp. 08/29', 'Mastercard •••• 5556 · Sam Patel · exp. 11/29'],
}
const shippingAddresses = ['18 Willow Lane, Apt 4, Northbridge, NY 10001', '72 Cedar Street, Apt 8, Northbridge, NY 10002']
const contextChoices = {
  'Account access': ['morgan_al@ex.test', 'sam.patel@ex.test'],
  'Network / IP profile': ['192.0.2.10 · Broadband', '198.51.100.24 · Mobile'],
  'Browser and cookie profile': ['Chrome · returning browser · cookie demo-A17', 'Firefox · fresh browser · cookie demo-B24'],
}

export function TransactionPreview() {
 const [quantities, setQuantities] = useState<Record<string, number>>({ camera: 0, headphones: 0 })
 const [recipient, setRecipient] = useState('')
 const cart = catalog.filter(item => quantities[item.id] > 0)
 const total = cart.reduce((sum, item) => sum + item.price * quantities[item.id], 0)
 const cartDescription = cart.map(item => `${quantities[item.id]} × ${item.name}`).join(' + ')
 const [billingAddress, setBillingAddress] = useState('')
 const [destination, setDestination] = useState('')
 const [draft, setDraft] = useState<Record<string, string>>(() => Object.fromEntries(Object.keys({ ...checkoutChoices, ...contextChoices }).map(label => [label, ''])))
 function fields(choices: Record<string, string[]>) {
  return Object.entries(choices).map(([label, values]) => <label className="field" key={label}>{label}<select name={label} value={draft[label]} onChange={event => setDraft(previous => ({ ...previous, [label]: event.target.value }))}><option value="">Choose…</option>{values.map(value => <option key={value}>{value}</option>)}</select></label>)
 }
 return <div className="transaction-boundary checkout-boundary">
  <section className="transaction-preview" aria-label="Illustrative hunter checkout">
   <header><h2>Build an illustrative test combination</h2><span>DESIGN ILLUSTRATION</span></header>
   <p className="b-caption">Choose the inputs a hunter could combine. This illustration uses fictional data and does not run a fraud decision system.</p>
   <details className="test-context"><summary>What the hunter receives</summary>
    <p>Approved hunters would receive test credentials for accounts and their associated payment details.</p>
    <div className="b-table starting-accounts"><table aria-label="Supplied accounts and their data"><thead><tr><th scope="col">Provided data</th><th scope="col">Account 1</th><th scope="col">Account 2</th></tr></thead><tbody>
     <tr><th scope="row">Login</th><td>morgan_al@ex.test</td><td>sam.patel@ex.test</td></tr>
     <tr><th scope="row">Account status</th><td>Established account</td><td>New account</td></tr>
     <tr><th scope="row">Name</th><td>Alex Morgan</td><td>Sam Patel</td></tr>
     <tr><th scope="row">Address</th><td>{shippingAddresses[0]}</td><td>{shippingAddresses[1]}</td></tr>
     <tr><th scope="row">Card</th><td>{checkoutChoices.Payment[0]}</td><td>{checkoutChoices.Payment[1]}</td></tr>
    </tbody></table></div>
   </details>
   <form aria-label="Build a test combination" onSubmit={event => event.preventDefault()}>
    <fieldset className="test-context"><legend>Test setup outside checkout</legend><p className="b-caption"> These signals would come from the organization’s usual collection mechanism. Hunters could inspect their own setup without knowing exactly which signals the organization uses.</p><div className="checkout-fields">{fields(contextChoices)}</div></fieldset>
    <fieldset className="shop-catalog"><legend>Available products</legend>{catalog.map(item => <label className="field" key={item.id}><strong>{item.name}</strong><span className="product-price">{usd(item.price)} each</span><span>Quantity</span><input aria-label={`${item.name} quantity`} name={`${item.id}-quantity`} type="number" min="0" step="1" value={quantities[item.id]} onChange={event => { const quantity = Math.max(0, Math.trunc(Number(event.target.value)) || 0); setQuantities(previous => ({ ...previous, [item.id]: quantity })) }} /></label>)}</fieldset>
    <p className="cart-total">Cart: {cartDescription || 'Empty'} <strong>{usd(total)}</strong></p>
    <div className="checkout-fields"><label className="field">Recipient<input name="recipient" autoComplete="off" required value={recipient} onChange={event => { setRecipient(event.target.value) }} /></label>{fields(checkoutChoices)}
     <label className="field">Billing address<input name="billing-address" autoComplete="off" required value={billingAddress} onChange={event => setBillingAddress(event.target.value)} /></label>
     <label className="field">Delivery address<input name="destination" autoComplete="off" required value={destination} onChange={event => { setDestination(event.target.value) }} /></label>
    </div>
    <p className="b-caption">Shipping has no fee in this illustration.</p>

   </form>
   <section className="combination-review" aria-label="Combination to test" aria-live="polite"><h3>Combination to test</h3><p>{cartDescription || 'No products selected'} · {usd(total)}</p><dl>{Object.entries({ 'Recipient': recipient, ...draft, 'Billing address': billingAddress, 'Delivery address': destination }).filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
  </section>
  <aside className="transaction-private" aria-label="Decision flow"><p className="b-kicker">DECISION FLOW</p><h2>From checkout to response</h2><h3>1 · Checkout input</h3><p>The platform sends the products, quantities, recipient, billing address, delivery address, payment token, and calculated amount.</p><h3>2 · Background signals</h3><p>The organization’s usual collection mechanism adds permitted connection, cookie, browser, device, and timing signals.</p><h3>3 · Fraud decision</h3><p>The decision system evaluates those inputs against earlier activity, linked entities, rules, and risk assessments. Its internal reasoning remains private.</p><h3>4 · Visible response</h3><p>The platform returns the order decision and later updates to the hunter, while preserving test history for subsequent attempts.</p></aside>
 </div>
}
