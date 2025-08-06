# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Seeding the Database

This project uses Firebase Firestore as a database. To get started with some sample data, you need to seed the database.

1.  **Set up Application Default Credentials**. If you are running this locally, you will need to authenticate with Google Cloud. You can do this by running the following command in your terminal:
    ```bash
    gcloud auth application-default login
    ```

2.  **Run the seed script**. Once you are authenticated, you can run the seed script using the following command:

    ```bash
    npm run seed
    ```

This will populate your Firestore database with the initial set of vendors and menu items.
