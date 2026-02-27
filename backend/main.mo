import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type BookId = Nat;

  type Book = {
    id : BookId;
    title : Text;
    author : Text;
    genre : Text;
    coverImageUrl : Text;
    description : Text;
    publishedYear : Nat;
    downloadUrl : Text;
  };

  type BookInput = {
    title : Text;
    author : Text;
    genre : Text;
    coverImageUrl : Text;
    description : Text;
    publishedYear : Nat;
    downloadUrl : Text;
  };

  let books = Map.empty<BookId, Book>();
  var currentBookId = 0;

  func getNextBookId() : BookId {
    currentBookId += 1;
    currentBookId;
  };

  public shared ({ caller }) func addBook(bookData : BookInput) : async BookId {
    let newBookId = getNextBookId();
    let newBook : Book = {
      id = newBookId;
      title = bookData.title;
      author = bookData.author;
      genre = bookData.genre;
      coverImageUrl = bookData.coverImageUrl;
      description = bookData.description;
      publishedYear = bookData.publishedYear;
      downloadUrl = bookData.downloadUrl;
    };
    books.add(newBookId, newBook);
    newBookId;
  };

  public query ({ caller }) func getBook(bookId : BookId) : async Book {
    switch (books.get(bookId)) {
      case (null) { Runtime.trap("Book not found") };
      case (?book) { book };
    };
  };

  public query ({ caller }) func getAllBooks() : async [Book] {
    books.values().toArray();
  };

  public query ({ caller }) func searchBooksByTitle(searchTerm : Text) : async [Book] {
    books.values().toArray().filter(
      func(book) {
        book.title.toLower().contains(#text(searchTerm.toLower()));
      }
    );
  };

  public query ({ caller }) func searchBooksByAuthor(searchTerm : Text) : async [Book] {
    books.values().toArray().filter(
      func(book) {
        book.author.toLower().contains(#text(searchTerm.toLower()));
      }
    );
  };

  public query ({ caller }) func filterBooksByGenre(genre : Text) : async [Book] {
    books.values().toArray().filter(
      func(book) {
        book.genre.toLower() == genre.toLower();
      }
    );
  };

  public shared ({ caller }) func deleteBook(bookId : BookId) : async () {
    switch (books.get(bookId)) {
      case (null) { Runtime.trap("Book not found") };
      case (?_) {
        books.remove(bookId);
      };
    };
  };
};
