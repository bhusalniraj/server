import { errorhandling } from "../error/all_error.js"

export const user_autheticate = async(req,res,next)=>{
    try{
        next()

    }
    catch(err) {errorhandling(err,res)}

}
export const user_authorzation = async(req,res,next)=>{
    try{
        next()

    }
    catch(err) {errorhandling(err,res)}

}

export const admin_autheticate = async(req,res,next)=>{
    try{

    }
    catch(err) {errorhandling(err,res)}

}
export const admin_authorzation = async(req,res,next)=>{
    try{

    }
    catch(err) {errorhandling(err,res)}

}