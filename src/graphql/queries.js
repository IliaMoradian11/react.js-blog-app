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

const GET_AUTHOR_BY_SLUG = gql`
  query getAuthor($slug: String!) {
    author(where: { slug: $slug }) {
      name
      slug
      avatar {
        url
      }
      description {
        html
      }
      field
      post {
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
  }
`;

const GET_BLOG_BY_SLUG = gql`
  query getBlog($slug: String!) {
    post(where: { slug: $slug }) {
      id
      title
      slug
      coverPhoto {
        url
      }
      description {
        html
      }
      author {
        name
        slug
        avatar {
          url
        }
        field
        description {
          text
        }
        post {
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
    }
  }
`;

export { GET_AUTHORS, GET_POSTS, GET_AUTHOR_BY_SLUG, GET_BLOG_BY_SLUG };
