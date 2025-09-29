const { countCountry, data, countTeam } = require('./ex3b-algoritmo')
const { classCount, names, flightData } = require('./ex3-con-objetos')

test("Spain has won 9 times", () => {
    expect(countCountry(data, "Spain")).toBe(9);
})

test("Real Madrid has won 5 times", () => {
    expect(countTeam(data, "Real Madrid")).toBe(5);
})

test("The number of people flying Business is 2", () => {
    expect(classCount(flightData, "Business")).toBe(2);
})

test("Should return all passenger names:", () => {
    const expectedNames = [
        'Alice Smith',
        'Bob Johnson',
        'David Brown',
        'Sophia Lee',
        'Michael Wilson',
        'Emily Anderson'
    ]
    expect(names(flightData)).toEqual(expectedNames);
})