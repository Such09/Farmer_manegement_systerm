import { User } from "../../model/user_model.js";
import { Cropinfo } from "../../model/cropModel.js";

export const farmers = async(req, res) => {
    try {        
        const totalFarmers = await User.countDocuments();

        return res.status(200).json({
            messages: "data fech successfully.",
            total: totalFarmers
        });
    } catch (error) {
        return res.status(500).json({
            message: "somethin went wrong",
            error
        });
    }
}

export const crops = async(req, res) => {
    try {        
        const totalCrop = await Cropinfo.countDocuments();

        return res.status(200).json({
            messages: "data fech successfully.",
            total: totalCrop
        });
    } catch (error) {
        return res.status(500).json({
            message: "somethin went wrong",
            error
        });
    }
}