class Assignment {
	static embed(selector, func) {
		const ans1 = document.querySelector(selector);
		if (ans1 && func) ans1.innerHTML = func.toString();
	}
	static main(count) {
		for (let i = 1; i <= count; i++) {
			const funcBody = Assignment[`f${i}`].toString();
			Assignment.embed(`.answer-${i}`, `const f${i} = ${funcBody}`);
			Assignment[`f${i}`]();
		}
	}
}

const randomize = (min, max) =>
	Math.floor(Math.random() * (max - min + 1)) + min;
