function checkString(checkedString, stringLength) {
  return checkedString.length <= stringLength;
}

checkString('кот', 20);

function checkPalindrome(str) {
  const normalizeStr = str.replaceAll(' ', '').toLowerCase();
  let newStr = '';

  for (let i = normalizeStr.length - 1; i >= 0; i--) {
    newStr += normalizeStr.at(i);
  }

  return newStr === normalizeStr;
}

checkPalindrome('Лёша на полке клопа нашёл ');
