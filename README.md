# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Seeding the Database

This project uses Supabase as a database. To get started with some sample data, you need to seed the database.

1.  **Set up Environment Variables**. Create a `.env` file in the root of your project and add your Supabase URL and keys. You can find these in your Supabase project settings.

    ```bash
    NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
    SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
    ```

2.  **Install Dependencies**. Make sure you have installed all the project dependencies.
    ```bash
    npm install
    ```

3.  **Run the seed script**. Once your environment variables are set, you can run the seed script using the following command:

    ```bash
    npm run seed
    ```

This will populate your Supabase database with the initial set of vendors and menu items.
