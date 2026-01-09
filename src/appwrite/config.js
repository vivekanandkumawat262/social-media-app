import conf from "../config/conf.js";
import { Client, ID , Databases, Storage, Query} from "appwrite";

export class Service{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
        .setEndpoint(conf.appwriteURL)
        .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async createPost({title, slug, content, featuredImage, status, userId}){
       try {
          return await this.databases.createDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,  
            // ID.unique(),
            slug,
            {
                title,
                // slug,
                content,
                featuredImage,
                status,
                userId
            }
          );
       } catch (error) {
        console.error("createPost error:", error);
        throw error;
       }
    }

    async updatePost(slug, { title, content, featuredImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    // slug,
                    content,
                    featuredImage,
                    status
                }
            );
        } catch (error) {
            console.error("updatePost error:", error);
            throw error;
        }
    }

    async deletePost(slug){
        try {
             await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
            return true;
        } catch (error) {
            console.error("deletePost error:", error);
            // throw error;
            return false;
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
        } catch (error) {
            console.error("getPost error:", error);
            throw error;
        }
    }

    async getPosts(queries = [Query.equal('status', 'active')]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
               
            );
        } catch (error) {
            console.error("listPosts error:", error);
            throw error;
        }
    }

    // file upload service 

    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
        } catch (error) {
            console.error("uploadFile error:", error);
            throw error;
        }
    }
}
const service = new Service();
export default service;