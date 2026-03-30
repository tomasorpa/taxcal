const { response } = require("express");
const { getMoneyAfterTaxes } = require("../helpers/getMoneyAfterTaxes");

const calcTaxes = async (req, res = response) => {
  try {
    const { region, country, salary } = req.body;
    const { netSalary, monthlySalary, hourlySalary } = getMoneyAfterTaxes(
      country,
      region,
      salary,
    );
    return res.status(200).json({
      salary: Number(salary),
      netSalary,
      monthlySalary,
      hourlySalary,
    });
  } catch (error) {
    return res.status(400).json({
      msg: "Fill out every input",
      error,
    });
  }
};

module.exports = { calcTaxes };
