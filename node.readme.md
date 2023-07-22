## Core Node Overview: `lib-render-templates-dir`

### Description

The `lib-render-templates-dir` Core Node is an integral utility tailored for rendering template directories using the Nunjucks templating engine. This node efficiently processes template files within a specified directory and outputs the rendered results to a designated output directory, all while maintaining the structural hierarchy of the templates.

### Features

1. **Nunjucks Integration**: Employs the Nunjucks templating engine for powerful template processing capabilities.
2. **Directory Rendering**: Processes an entire directory of templates, ensuring a streamlined and consistent output.
3. **Flexible Pattern Matching**: Allows users to specify patterns for targeted template processing, defaulting to the ".njk" file extension.
4. **Contextual Rendering**: Provides the ability to pass in a context object, making data-driven template rendering possible.
5. **Output Directory Flexibility**: Renders templates and saves the outputs to a designated directory, preserving the original structure.
6. **Detailed Rendering Output**: Returns a list of rendered files, specifying their source and output paths.

### Use Cases

- **Batch Template Processing**: Especially useful when there's a need to process a large number of templates in one go, such as website generation or document automation.
- **Dynamic Content Rendering**: In scenarios where content changes frequently, and templates need to be re-rendered with new data.
- **Development & Production Environments**: Can be used in development to preview rendered templates and in production to generate final outputs.

The `lib-render-templates-dir` node stands as a versatile tool for those seeking to automate the template rendering process, especially in environments where large-scale, consistent, and dynamic template rendering is essential.