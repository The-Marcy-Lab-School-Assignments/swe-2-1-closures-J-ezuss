const makeIdFunc = () => {
  let maker = 0;
  const idMaker = () => {
    maker++;
    return maker;
  };
  return idMaker;
};

const makePasswordChecker = (correctPassword) => {
  let guessTimes = 0;
  const passwordChecker = (guess) => {
    if (guessTimes === 3) {
      return "Account locked";
    }
    if (guess === correctPassword) {
      guessTimes++;
      return true;
    } else {
      guessTimes++;
      return false;
    }
  };
  return passwordChecker;
};

const makeMultiplier = (multiplier) => {
  return (numbers) => {
    return numbers.map((num) => num * multiplier);
  };
};

const makeFilterByLength = (length) => {
  (strings) => strings.filter((str) => str.length <= maxLength);
};

const makeGradeTracker = () => {};

const makeShoppingList = () => {
  let list = [];
  return {
    getItems() {
      return [...list];
    },
    addItem(item) {
      list.push(item);
      console.log(
        `${item} successfully added! Now you have ${list.length} item(s).`
      );
      return list.length;
    },
    removeItem(item) {
      for (let i = 0; i < list.length; i++) {
        if (list[i] === item) {
          list.splice(i, 1);
          console.log(
            `${item} successfully removed. You now have ${list.length} item(s).`
          );
          return true;
        }
      }
      console.log(`${item} not found.`);
      return false;
    },
  };
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
