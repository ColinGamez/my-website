<?php
/**
 * Portfolio Theme Functions
 */

// Disable WordPress admin bar
add_filter('show_admin_bar', '__return_false');

// Serve static files from Next.js build
function portfolio_serve_static() {
    $request_uri = $_SERVER['REQUEST_URI'];
    $static_dir = get_template_directory() . '/static';
    
    // Route mapping
    $routes = [
        '/' => '/index.html',
        '/projects' => '/projects.html',
        '/about' => '/about.html',
        '/contact' => '/contact.html',
    ];
    
    // Clean the URI
    $clean_uri = rtrim(parse_url($request_uri, PHP_URL_PATH), '/');
    if (empty($clean_uri)) $clean_uri = '/';
    
    // Find matching route
    if (isset($routes[$clean_uri])) {
        $file = $static_dir . $routes[$clean_uri];
        
        if (file_exists($file)) {
            // Set proper content type
            header('Content-Type: text/html; charset=UTF-8');
            readfile($file);
            exit;
        }
    }
    
    // Serve static assets (_next, favicon, etc)
    if (preg_match('/\.(js|css|svg|png|jpg|jpeg|gif|ico|woff|woff2|ttf|json)$/', $request_uri)) {
        $file_path = $static_dir . parse_url($request_uri, PHP_URL_PATH);
        
        if (file_exists($file_path)) {
            $mime_types = [
                'js' => 'application/javascript',
                'css' => 'text/css',
                'svg' => 'image/svg+xml',
                'png' => 'image/png',
                'jpg' => 'image/jpeg',
                'jpeg' => 'image/jpeg',
                'gif' => 'image/gif',
                'ico' => 'image/x-icon',
                'woff' => 'font/woff',
                'woff2' => 'font/woff2',
                'ttf' => 'font/ttf',
                'json' => 'application/json',
            ];
            
            $ext = pathinfo($file_path, PATHINFO_EXTENSION);
            $mime = $mime_types[$ext] ?? 'application/octet-stream';
            
            header('Content-Type: ' . $mime);
            readfile($file_path);
            exit;
        }
    }
}
add_action('template_redirect', 'portfolio_serve_static');

// Remove WordPress default styles/scripts
function portfolio_remove_defaults() {
    wp_dequeue_style('wp-block-library');
    wp_dequeue_style('wp-block-library-theme');
    wp_dequeue_style('global-styles');
}
add_action('wp_enqueue_scripts', 'portfolio_remove_defaults', 100);
