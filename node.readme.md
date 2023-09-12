
## Core Node Overview: `lib-render-templates-dir`

### Description

The `lib-render-templates-dir` Core Node is a comprehensive utility designed for rendering template directories using the Nunjucks templating engine. This node efficiently processes template files within a specified directory, outputs the rendered results to a designated output directory, and maintains the structural hierarchy of the templates. Additionally, it offers the flexibility to copy files that do not match the specified pattern directly to the output directory.

### Features

1. **Nunjucks Integration**: Utilizes the Nunjucks templating engine for robust template processing capabilities.
2. **Directory Rendering**: Processes an entire directory of templates, ensuring a streamlined and consistent output.
3. **Flexible Pattern Matching**: Allows users to specify patterns for targeted template processing, defaulting to the ".njk" file extension.
4. **Contextual Rendering**: Provides the ability to pass in a context object, facilitating data-driven template rendering.
5. **Output Directory Flexibility**: Renders templates and saves the outputs to a designated directory, preserving the original structure.
6. **Non-Matching File Handling**: Offers an option to copy files that don't match the specified pattern directly to the output directory.
7. **Overwrite Control**: Provides an option to prevent overwriting of existing files in the output directory.
8. **Detailed Rendering Output**: Returns a list of rendered files, detailing their source and output paths.

### Use Cases

- **Batch Template Processing**: Particularly beneficial for scenarios requiring the processing of a vast number of templates simultaneously, such as website generation or document automation.
- **Dynamic Content Rendering**: Useful in situations where content changes frequently, necessitating the re-rendering of templates with updated data.
- **Development & Production Environments**: Suitable for both development (to preview rendered templates) and production (to generate final outputs).

The `lib-render-templates-dir` node serves as a versatile instrument for those aiming to automate the template rendering process, especially in contexts demanding large-scale, consistent, and dynamic template rendering.