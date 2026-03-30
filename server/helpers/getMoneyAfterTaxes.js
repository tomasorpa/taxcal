/**
 *
 * @param {string} country
 * @param {string} region
 * @param {number} money
 */
const getMoneyAfterTaxes = (country, region, salary) => {
  let taxRate = 0;
  switch (country) {
    case "spain":
      taxRate = 0.3;
      break;
    case "uk":
      taxRate = 0.35;
      break;
    case "colombia":
      taxRate = 0.27;
      break;
    case "canada":
      taxRate = 0.25;
      break;
    default:
      break;
  }

    const netSalary = salary - salary * taxRate;
    const monthlySalary = netSalary / 12
    const hourlySalary=monthlySalary/160
  return {netSalary,monthlySalary,hourlySalary};
};
module.exports={getMoneyAfterTaxes}