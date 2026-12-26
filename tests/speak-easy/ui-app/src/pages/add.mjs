export function add({ errors = {} } = {}) {
  return `
<header>
  <h1>Add something new to your pantry</h1>
  <p>Fill out the simple form below to add an item. We kept it short on purpose, because you're busy enough already.</p>
</header>
<form>
  <label for="name">What would you like to add?</label>
  <input id="name" name="name" placeholder="e.g., that rice you always forget you have" aria-describedby="name-help" />
  <p id="name-help">Give your item a name so you can easily recognize it later.</p>
  ${errors.name ? `<p role="alert">Hmm, looks like you forgot to give your item a name. Every item deserves one!</p>` : ""}

  <label for="count">How many do you have?</label>
  <input id="count" name="count" type="number" min="1" max="99" aria-describedby="count-help" />
  <p id="count-help">Simply enter the number of units you currently have on hand. You can track up to 99 of each item.</p>

  <label for="expires">Expiry date (optional, no pressure!)</label>
  <input id="expires" name="expires" type="date" />

  <label for="photo">Add a photo to bring it to life</label>
  <input id="photo" name="photo" type="file" accept="image/jpeg,image/png" aria-describedby="photo-help" />
  <p id="photo-help">Photos make your pantry feel like home. JPG or PNG, up to 5 MB. Photos are deleted after 30 days.</p>

  <button type="submit">Add this item to my pantry</button>
  <a href="/items">Never mind, take me back</a>
</form>`;
}
