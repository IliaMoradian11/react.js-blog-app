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
      content {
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
          html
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

const GET_COMMENTS = gql`
  query getComments($slug: String!) {
    comments(where: { post: { slug: $slug } }) {
      id
      name
      text
    }
  }
`;

export {
  GET_AUTHORS,
  GET_POSTS,
  GET_AUTHOR_BY_SLUG,
  GET_BLOG_BY_SLUG,
  GET_COMMENTS,
};
