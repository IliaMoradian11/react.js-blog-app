import { gql } from "@apollo/client";

const GET_AUTHORS = gql`
  query {
    authors {
      id
      name
      slug
      avatar {
        url
      }
    }
  }
`;

const GET_POSTS = gql`
  query {
    posts {
      id
      title
      slug
      coverPhoto {
        url
      }
      author {
        name
        slug
        avatar {
          url
        }
      }
    }
  }
`;

export { GET_AUTHORS, GET_POSTS };
