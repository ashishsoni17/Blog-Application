import conf from '../conf/conf.js'
import {Client,Account,ID} from 'appwrite';

export class AuthService{
    
    client = new Client();
    account;
    
    // For default values when object is created
    constructor(){
        this.client
            .setEndpoint(conf.appwriteURL)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client) ;   
    }
    
    async createAccount({email, password, name}){
        try{
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if(userAccount){
                //call another method/ if user exists then give me login acess
                return this.login({email,password});
            }else{
                return userAccount
            }
        }catch(error){
            throw error
        }
    }

    async login({email, password}) {
        try{
            //Creating session for the user
            return await this.account.createEmailPasswordSession(email, password) ;
        }catch(error){
            throw error
        }
    }

    //To check whether we are logged in or not
    async getCurrentUser() {
        try{
            return await this.account.get(); //returns a promise
        }catch(error){
            console.log("Appwrite service :: getCurrentUser :: error",error);
            return null;
        }
    }

    async logout(){
        try{
            await this.account.deleteSessions();
        }catch(error){
            console.log("Appwrite service :: logout :: error",error);
        }
    }
}

//creating an Object and exporting it,(no need for object creation after importing in a different file )
const authService = new AuthService();

export default authService



