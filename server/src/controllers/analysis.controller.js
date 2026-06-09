import log from "../helpers/log.js";
import { getTicketVolumeService } from "../services/analysis.service.js";

export const getTicketVolume = async (req, res) => {
  try {
    const { startDate, endDate, departmentId } = req.query;
    const query = { startDate, endDate };
    if (departmentId) {
      query.departmentId = departmentId;
    }

    const volume = await getTicketVolumeService(query);
    res.json({
      status: true,
      message: "Ticket volume retrieved successfully",
      result: volume,
    });
  } catch (error) {
    log(
      "error",
      `Error occurred while fetching ticket volume: ${error.message}`,
      req.ip,
    );
    res
      .status(error.status || 500)
      .json({ status: false, message: error.message });
  }
};
