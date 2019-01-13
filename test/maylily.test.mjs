import maylily from "maylily"; // eslint-disable-line import/no-unresolved

{
	describe("sequence", testSequence);
}

/**
 * mock Date.now()
 * @param {number} value date value
 * @returns {void}
 */
function mockNow(value)
{
	Date.now = () =>
	{
		return value;
	};
}

/**
 * test sequences
 * @returns {void}
 */
function testSequence()
{
	it("generates ID", async() =>
	{
		const options = {
			generatorId: 0,
		};

		// sequence
		mockNow(Date.parse("2019-01-01T00:00:00Z"));
		await expect(maylily(options)).resolves.toEqual("1257485893632000000");
		await expect(maylily()).resolves.toEqual("1257485893632000001");
		await expect(maylily()).resolves.toEqual("1257485893632000002");
		await expect(maylily()).resolves.toEqual("1257485893632000003");

		// update now
		mockNow(Date.parse("2019-01-01T00:00:01Z"));
		await expect(maylily()).resolves.toEqual("1257485895729152000");
		await expect(maylily()).resolves.toEqual("1257485895729152001");
		await expect(maylily()).resolves.toEqual("1257485895729152002");
		await expect(maylily()).resolves.toEqual("1257485895729152003");
	});
	it("rewinds time", async() =>
	{
		mockNow(Date.parse("2000-01-01T00:00:00Z"));
		await expect(maylily()).rejects.toThrow();
	});
}
