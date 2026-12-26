const MESSAGES = {
  STORAGE_FULL: "Uh-oh! We've run out of room to store your items. This can happen when there are lots of photos. Please delete some photos and try again.",
  PHOTO_TOO_LARGE: "Whoa, that's a big photo! Please choose one that is smaller than 5 MB.",
  INVITE_LIMIT: "Your household is a full house! You've already invited 5 people, which is the maximum.",
  OFFLINE: "It seems like you've wandered off the grid. Please check your internet connection and give it another go.",
};

export function errorMessage(code) {
  return MESSAGES[code] ?? "Oops! Something went wrong on our end. Our team of kitchen elves is on it!";
}
