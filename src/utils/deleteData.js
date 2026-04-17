const deleteData = async (model, id) => {

    const exist = await model.findOne({ _id: id, isDeleted: false });
    let message = " ", success = false, status = null;

    if (!exist) {
        message = "not found...",
        status = 401
    } 
    else{
        const data = await model.findByIdAndUpdate(id, { isDeleted: true });
        message = "successfully deleted...",
        status = 200,
        success = true
    }

    return {
        status,
        success,
        message
    }

};

export default deleteData