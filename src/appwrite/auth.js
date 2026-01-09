import conf from '../config/conf.js'
import { Client, Account, ID } from 'appwrite'

export class AuthService {
    client = new Client()
    account

    constructor() {
        this.client
            .setEndpoint(conf.appwriteURL)
            .setProject(conf.appwriteProjectId)

        this.account = new Account(this.client)
    }

    async createAccount({ email, password, name } = {}) {
        if (!email || !password) {
            throw new Error("Email and password are required")
        }

       
        try {
            const user = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            )

            if (user) {
                return await this.login({ email, password })
            }

            throw new Error("User creation failed")
        } catch (error) {
          console.error("createAccount error:", error)
          throw error;
        }
        
    }


    async login({ email, password }) {
        return await this.account.createEmailPasswordSession(
            email,
            password
        )
    }

    async getCurrentUser() {
        return await this.account.get()
    }

    async logout() {
        await this.account.deleteSessions()
    }
}

const authService = new AuthService()
export default authService



// import conf from '../config/conf.js';
// import { Client, Account, ID } from 'appwrite';

// export class AuthService {
//     client = new Client();
//     account;

//     constructor() {
//         this.client
//             .setEndpoint(conf.appwriteURL)
//             .setProject(conf.appwriteProjectId);
//         this.account = new Account(this.client);
//     }

//     async createAccount({email, password, name}) {
//         try {
//             const userAccount = await this.account.create(ID.unique(), email, password, name);
//             if (userAccount) {
//                 //call another method to create user session
//                 const session = await this.login({email, password});
//                 return session;
//             }else {
//                 return userAccount;
//             }
//             throw new Error("User creation failed");
//         } catch (error) {
//             throw error;
//         }    
//     }

//     async login({email, password}) {
//         try {
//             const session = await this.account.createEmailSession(email, password);
//             return session;
//         } catch (error) {
//             throw error;
//         }
//     }
//    async getCurrentUser() {
//     try {
//         const user = await this.account.get();
//         return user;
//     } catch (error) {
//         console.log("Error fetching current user:", error);
//         throw error;
//     }
//     return null;
//    }

//    async logout() {
//       try {
//             await this.account.deleteSessions();

//       } catch (error) {
//             console.log("Error logging out:", error);
//             throw error;
//       }
//    }
// }
// const authService = new AuthService();

// export default authService;
